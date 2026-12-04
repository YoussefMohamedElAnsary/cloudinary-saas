import { v2 as cloudinary } from 'cloudinary';
import { auth } from '@clerk/nextjs/server';
import { NextResponse, NextRequest } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient()

cloudinary.config({
    cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

interface CloudinaryUploadResult {
    public_id: string;
    bytes: number;
    duration?: number;
    [key: string]: unknown;
}

export async function POST(req: NextRequest) {
    const { userId } = await auth();

    if (!userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    try {
        if (!process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
            || !process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY
            || !process.env.CLOUDINARY_API_SECRET) {
            return NextResponse.json(
                { error: 'Cloudinary configuration is missing' },
                { status: 500 }
            );
        }
        const formData = await req.formData();
        const file = formData.get('file') as File | null;
        const name = formData.get('title') as string | null;
        const description = formData.get('description') as string | null;
        const originalSize = formData.get('originalSize') as string | null;

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 });
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const result = await new Promise<CloudinaryUploadResult>((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
                { 
                    resource_type: 'video',
                    folder: 'video-uploads',
                    transformation: [
                        { quality: 'auto', fetch_format: 'mp4' },
                    ]
                },
                 (error, result) => {
                    if (error) {
                        reject(error);
                    } else if (!result) {
                        reject(new Error('Cloudinary returned no upload result'));
                    } else {
                        resolve(result as CloudinaryUploadResult);
                    }
                }
            );
            uploadStream.end(buffer);
        });
        const video = await prisma.video.create({
            data: {
                name: name || 'Untitled',
                description: description || '',
                originalSize: originalSize || '',
                publicId: result.public_id,
                compressedSize: result.bytes.toString(),
                duration: result.duration || 0,
            }
        })
        return NextResponse.json(video);
    } catch (error) {
        console.error('Error uploading video:', error);
        return NextResponse.json({ error: 'Failed to upload video' }, { status: 500 });
    } finally {
        await prisma.$disconnect();
    }
}