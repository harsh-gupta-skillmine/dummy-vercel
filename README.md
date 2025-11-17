# Image Gallery App

A full-stack Next.js application with image upload and management functionality.

## Features

- 🖼️ Image upload via drag & drop or file selection
- 📱 Responsive gallery view
- 🎛️ Dashboard for managing uploaded images
- 🗄️ Neon Postgres database with Prisma ORM
- 🚀 Built with Next.js 14 (App Router)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Database

1. Create a Neon Postgres database at [neon.tech](https://neon.tech)
2. Copy your connection string
3. Create a `.env` file in the root directory:

```env
DATABASE_URL="your-neon-postgres-connection-string"
```

### 3. Initialize Database

```bash
# Generate Prisma Client
npm run db:generate

# Push schema to database
npm run db:push
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the gallery.

Visit [http://localhost:3000/dashboard](http://localhost:3000/dashboard) to manage images.

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── images/          # API routes for images
│   │   └── upload/          # Image upload endpoint
│   ├── dashboard/           # Dashboard page
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home/gallery page
│   └── globals.css          # Global styles
├── lib/
│   └── prisma.ts            # Prisma client instance
├── prisma/
│   └── schema.prisma        # Database schema
└── public/
    └── uploads/             # Uploaded images (created automatically)
```

## API Endpoints

- `GET /api/images` - Get all images
- `POST /api/upload` - Upload an image
- `DELETE /api/images/[id]` - Delete an image

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Prisma** - Database ORM
- **Neon Postgres** - Serverless PostgreSQL database
- **Vercel Blob Storage** - Cloud file storage (for production)
- **React Dropzone** - File upload component

## Deployment to Vercel

This app is ready to deploy to Vercel! See [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md) for detailed deployment instructions.

**Quick Steps:**
1. Push your code to GitHub
2. Create a Vercel Blob Storage in Vercel Dashboard
3. Import your repository in Vercel
4. Add environment variables: `DATABASE_URL` and `BLOB_READ_WRITE_TOKEN`
5. Deploy!

The app automatically uses Vercel Blob Storage in production and falls back to local file storage for development.

