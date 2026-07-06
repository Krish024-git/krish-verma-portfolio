# Krish Verma Portfolio

Premium, dynamic Data Science, AI and Machine Learning portfolio with admin dashboard for Krish Verma.

## Stack

- Next.js latest, TypeScript, Tailwind CSS
- Framer Motion, ShadCN-style reusable UI, Lucide React, React Icons
- MongoDB + Mongoose
- JWT admin authentication with bcrypt password hashing
- Production-safe file uploads with Cloudinary, plus local fallback to `public/uploads`
- Dynamic SEO, sitemap, robots, responsive UI, dark/light mode

## Features

- Dynamic portfolio pages: Hero, About, Skills, Projects, Research, Achievements, Blog, Contact
- Print-ready resume page at `/resume` with Save as PDF support
- Admin dashboard with CRUD for projects, blogs, skills, achievements, certificates, research papers, social links, and messages
- Social profile manager with platform icon automation, visibility toggle, display ordering, custom icon upload field, tooltips, floating sidebar, footer/contact/hero display
- Upload images, PDFs, research papers, resume paths, and certificates
- GitHub stats cards and LeetCode-ready social/profile support
- Contact form saved to MongoDB
- Activity logs for admin CRUD actions
- Vercel and MongoDB Atlas ready

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` from `.env.example`:

```bash
MONGODB_URI=mongodb+srv://USER:PASSWORD@cluster.mongodb.net/krish-portfolio
JWT_SECRET=replace-with-a-long-random-secret
ADMIN_EMAIL=krishverma7366@gmail.com
ADMIN_PASSWORD=ChangeMe123!
NEXT_PUBLIC_SITE_URL=http://localhost:3000
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
CLOUDINARY_FOLDER=krish-portfolio
```

3. Seed the database:

```bash
npm run seed
```

4. Start development:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Admin

Go to `/admin/login` and use the `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `.env.local`.

Dashboard modules:

- `/admin/dashboard/projects`
- `/admin/dashboard/profile`
- `/admin/dashboard/blogs`
- `/admin/dashboard/skills`
- `/admin/dashboard/socials`
- `/admin/dashboard/research`
- `/admin/dashboard/achievements`
- `/admin/dashboard/certificates`
- `/admin/dashboard/education`
- `/admin/dashboard/experience`
- `/admin/dashboard/messages`

## Deployment

1. Create a MongoDB Atlas cluster.
2. Create a free Cloudinary account for permanent image/PDF uploads.
3. Add the same environment variables in Vercel Project Settings.
4. Deploy with Vercel.
5. Run seed locally against Atlas or create the first admin by logging in with matching `ADMIN_EMAIL` and `ADMIN_PASSWORD`.

## Cloudinary Uploads

For production uploads, add these variables in `.env.local` and in Vercel:

```bash
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLOUDINARY_FOLDER=krish-portfolio
```

You can find these in Cloudinary Dashboard → API Keys. When these are present, admin uploads go to Cloudinary and stay permanent after deployment.

## Notes

- Public pages use safe fallback content if MongoDB is not configured, so the design can be previewed quickly.
- Admin pages require MongoDB because CRUD operations need persistence.
- If Cloudinary variables are missing, uploads fall back to local `public/uploads`, which is fine for development but not permanent on Vercel.
