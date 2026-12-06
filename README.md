# Frameflow

Frameflow is a media workspace for uploading and browsing videos, previewing them in the browser, and preparing images for common social media formats. It is built with Next.js, Cloudinary, Clerk, and PostgreSQL.

## Features

- **Authentication** with Clerk sign-in and sign-up pages.
- **Video library** with thumbnails, hover previews, duration, upload date, original and compressed file sizes, and a compression comparison.
- **Video uploads** with a title and optional description. The upload form enforces a 70 MB file-size limit and stores video metadata in PostgreSQL.
- **Cloudinary video processing** using automatic quality and MP4 conversion for uploads and browser-compatible MP4 previews.
- **Social image creator** that uploads an image, previews Cloudinary transformations, and supports:
  - Instagram Portrait (4:5)
  - Instagram Square (1:1)
  - Twitter Post (16:9)
  - Twitter Header (3:1)
  - Facebook Cover (205:78)
- **Dark responsive workspace** with navigation for the library, video uploads, and social image creator.

## Routes

| Route | Description |
| --- | --- |
| `/` | Public landing page |
| `/sign-in` | Clerk sign-in |
| `/sign-up` | Clerk sign-up |
| `/home` | Video library |
| `/video-upload` | Upload a video |
| `/social-share` | Create and download a social media image |

## API

| Method and route | Description |
| --- | --- |
| `GET /api/videos` | Returns video records, newest first. This endpoint is currently public. |
| `POST /api/videos-upload` | Authenticated video upload to Cloudinary and metadata storage in PostgreSQL. |
| `POST /api/images-upload` | Authenticated image upload to Cloudinary. |

## Tech stack

- Next.js 16 and React 19
- TypeScript
- Tailwind CSS 4 and DaisyUI 5
- Cloudinary and `next-cloudinary`
- Clerk authentication
- Prisma ORM and PostgreSQL

## Requirements

- Node.js 20.9 or later
- npm
- A PostgreSQL database
- Cloudinary account credentials
- Clerk application credentials

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:

   ```dotenv
   DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"

   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your-clerk-publishable-key"
   CLERK_SECRET_KEY="your-clerk-secret-key"

   NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud-name"
   NEXT_PUBLIC_CLOUDINARY_API_KEY="your-cloudinary-api-key"
   CLOUDINARY_API_SECRET="your-cloudinary-api-secret"
   ```

   Replace the example values with credentials from your PostgreSQL, Clerk, and Cloudinary accounts. Keep secrets such as `CLERK_SECRET_KEY` and `CLOUDINARY_API_SECRET` out of source control. Environment files are ignored by Git.

3. Generate the Prisma client and sync the schema to your database:

   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## Data model

The Prisma `Video` model stores:

- Name and optional description
- Cloudinary public ID
- Original and compressed file sizes
- Video duration
- Creation and update timestamps

The schema is defined in `prisma/schema.prisma`; the database connection is configured with `DATABASE_URL`.

## Project structure

```text
app/
  (app)/                 Workspace pages and navigation
  (auth)/                Shared auth layout and Clerk pages
  api/                   Video and image API routes
  globals.css            Global styles and dark theme
  layout.tsx             Root layout and providers
  page.tsx               Public landing page
components/
  VideoCard.tsx          Video thumbnail, preview, and metadata card
prisma/
  schema.prisma          PostgreSQL data model
```
