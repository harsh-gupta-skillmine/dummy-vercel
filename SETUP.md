# Quick Setup Guide

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Neon Postgres Database

1. Go to [https://neon.tech](https://neon.tech) and create a free account
2. Create a new project
3. Copy your connection string (it will look like: `postgresql://username:password@ep-xxx-xxx.region.aws.neon.tech/dbname?sslmode=require`)

## Step 3: Configure Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="your-neon-connection-string-here"
```

Replace `your-neon-connection-string-here` with your actual Neon Postgres connection string.

## Step 4: Initialize Database

```bash
# Generate Prisma Client
npm run db:generate

# Push schema to database
npm run db:push
```

## Step 5: Run the Application

```bash
npm run dev
```

The application will be available at:
- **Gallery**: http://localhost:3000
- **Dashboard**: http://localhost:3000/dashboard

## Usage

1. Visit the dashboard at `/dashboard`
2. Drag and drop images or click to select files
3. Images will be uploaded and saved to the database
4. View all images on the home page (`/`)
5. Manage (delete) images from the dashboard

## Troubleshooting

- If you get database connection errors, verify your `DATABASE_URL` in `.env`
- Make sure you've run `npm run db:push` to create the database tables
- The `public/uploads` directory will be created automatically when you upload your first image

