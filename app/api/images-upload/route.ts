import { v2 as cloudinary } from 'cloudinary';
import { auth } from '@clerk/nextjs/server';
import { NextResponse, NextRequest } from 'next/server';

cloudinary.config({
    cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

interface CloudinaryUploadResult {
    public_id: string;
    [key: string]: unknown;
}

export async function POST(req: NextRequest) {
    const { userId } = await auth();
    if (!userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    try {
        const cloudinaryConfigValues = [
            process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
            process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,
            process.env.CLOUDINARY_API_SECRET
        ];
        if (cloudinaryConfigValues.some(
            value => !value || /^(your_|<.+>$)/i.test(value.trim())
        )) {
            return NextResponse.json(
                { error: 'Cloudinary configuration is missing or still uses placeholder values' },
                { status: 500 }
            );
        }

        const formData = await req.formData();
        const file = formData.get('file') as File | null;
        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 });
        }
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const result = await new Promise<CloudinaryUploadResult>((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
                { folder: 'next-cloudinary-uploads' }, (error, result) => {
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
        return NextResponse.json(
            {
                public_id: result.public_id
            },
            {
                status: 200
            }
        );
    } catch (error) {
        let message: string;
        if (error instanceof Error) {
            message = error.message;
        } else if (typeof error === 'string') {
            message = error;
        } else {
            try {
                message = JSON.stringify(error) ?? String(error);
            } catch {
                message = String(error);
            }
        }
        console.error('Error uploading image:', message);
        return NextResponse.json(
            {
                error: 'Failed to upload image',
                ...(process.env.NODE_ENV === 'development' ? { details: message } : {})
            },
            { status: 500 }
        );
    }
}