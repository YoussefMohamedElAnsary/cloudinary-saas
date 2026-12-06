export interface Video {
    name: string;
    id: string;
    description: string | null;
    publicId: string;
    compressedSize: string;
    originalSize: string;
    duration: number;
    createdAt: Date;
    updatedAt: Date;
}