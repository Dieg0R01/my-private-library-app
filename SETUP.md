# 🚀 Complete Setup Guide for MyPrivateLibrary

This guide will walk you through setting up MyPrivateLibrary from scratch.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Local Development Setup](#local-development-setup)
3. [Supabase Configuration](#supabase-configuration)
4. [Google Books API Setup](#google-books-api-setup)
5. [Running the Application](#running-the-application)
6. [Deployment](#deployment)
7. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.x or higher ([Download](https://nodejs.org/))
- **npm** or **yarn** (comes with Node.js)
- **Git** ([Download](https://git-scm.com/))
- A **Supabase account** (free tier available at [supabase.com](https://supabase.com))
- A **Google Cloud account** (optional, for Google Books API key)

---

## Local Development Setup

### Step 1: Clone the Repository

```bash
git clone <your-repository-url>
cd my-private-library-app
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 14+
- React 18+
- TypeScript
- Tailwind CSS
- Supabase libraries
- shadcn/ui components
- and more...

---

## Supabase Configuration

### Step 1: Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click **"New Project"**
3. Fill in the details:
   - **Name**: MyPrivateLibrary (or any name you prefer)
   - **Database Password**: Choose a strong password (save this!)
   - **Region**: Choose the closest region to your users
   - **Pricing Plan**: Free tier is sufficient for development
4. Click **"Create new project"**
5. Wait for the project to be created (this may take 2-3 minutes)

### Step 2: Get API Keys

1. In your Supabase project dashboard, go to **Settings** → **API**
2. You'll find three important values:

   - **Project URL**: Something like `https://xxxxxxxxxxxxx.supabase.co`
   - **anon/public key**: A long JWT token (safe to use in browser)
   - **service_role key**: Another JWT token (keep this secret!)

3. Copy these values - you'll need them in the next step

### Step 3: Configure Authentication

1. Go to **Authentication** → **Providers** in your Supabase dashboard
2. Make sure **Email** is enabled (it should be by default)
3. For development, disable email confirmation:
   - Go to **Authentication** → **Settings**
   - Find **"Enable email confirmations"**
   - Toggle it OFF for development (you can enable it later in production)

### Step 4: Create the Database Schema

1. Go to **SQL Editor** in your Supabase dashboard
2. Click **"New query"**
3. Copy and paste the contents of `supabase/schema.sql` from this project
4. Click **"Run"** to execute the SQL
5. You should see a success message

The schema will create:
- `books` table with all necessary columns
- Row Level Security (RLS) policies
- Indexes for performance
- Triggers for automatic timestamp updates

### Step 5: Verify the Setup

1. Go to **Table Editor** in Supabase
2. You should see the `books` table
3. Click on the table to view its structure
4. Check that RLS is enabled (you'll see a shield icon)

---

## Google Books API Setup

The Google Books API is optional but recommended for production use. Without an API key, the app will still work but with lower rate limits.

### Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click **"Select a project"** → **"New Project"**
3. Enter a project name (e.g., "MyPrivateLibrary")
4. Click **"Create"**

### Step 2: Enable the Books API

1. In your project, go to **"APIs & Services"** → **"Library"**
2. Search for **"Books API"**
3. Click on it and then click **"Enable"**

### Step 3: Create an API Key

1. Go to **"APIs & Services"** → **"Credentials"**
2. Click **"Create Credentials"** → **"API Key"**
3. Your API key will be generated
4. (Optional) Click **"Restrict Key"** to add security:
   - **Application restrictions**: Set to "HTTP referrers" and add your domain
   - **API restrictions**: Select "Books API"
5. Copy the API key

### Step 4: (Optional) Set Usage Limits

1. Go to **"APIs & Services"** → **"Books API"** → **"Quotas"**
2. Review the default quotas (1,000 requests per day)
3. You can request higher quotas if needed

---

## Running the Application

### Step 1: Configure Environment Variables

1. Copy the example environment file:

```bash
cp .env.example .env.local
```

2. Open `.env.local` in your text editor

3. Fill in your credentials:

```env
# Supabase Configuration (Required)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here

# Google Books API (Optional but recommended)
NEXT_PUBLIC_GOOGLE_BOOKS_API_KEY=your-google-books-api-key-here
```

4. Save the file

**Important**: Never commit `.env.local` to version control. It's already in `.gitignore`.

### Step 2: Start the Development Server

```bash
npm run dev
```

The application will start at [http://localhost:3000](http://localhost:3000)

### Step 3: Test the Application

1. Open your browser and go to `http://localhost:3000`
2. You should see the landing page
3. Click **"Get Started"** to create an account
4. Fill in your email and password
5. You should be redirected to the dashboard
6. Try adding a book using the Google Books search

---

## Deployment

### Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

#### Step 1: Prepare Your Repository

```bash
git add .
git commit -m "Initial commit: MyPrivateLibrary app"
git push origin main
```

#### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New"** → **"Project"**
3. Import your GitHub repository
4. Configure the project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./`
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)

#### Step 3: Add Environment Variables

In Vercel's project settings, add all your environment variables:

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
NEXT_PUBLIC_GOOGLE_BOOKS_API_KEY
```

#### Step 4: Deploy

1. Click **"Deploy"**
2. Wait for the build to complete
3. Your app will be live at `https://your-app.vercel.app`

#### Step 5: Update Supabase Configuration

1. Go to your Supabase dashboard
2. Navigate to **Authentication** → **URL Configuration**
3. Update the following:
   - **Site URL**: `https://your-app.vercel.app`
   - **Redirect URLs**: Add `https://your-app.vercel.app/**`

---

## Troubleshooting

### Issue: "Unauthorized" error when accessing dashboard

**Solution**:
- Clear your browser cookies
- Log out and log back in
- Check that your Supabase credentials in `.env.local` are correct
- Verify that the user exists in Supabase Auth dashboard

### Issue: Google Books search returns no results

**Solution**:
- Check browser console for error messages
- Verify your Google Books API key is correct
- Ensure the Books API is enabled in Google Cloud Console
- Try searching without an API key (it should still work with lower limits)

### Issue: "Failed to fetch books" error

**Solution**:
- Check that the `books` table exists in Supabase
- Verify RLS policies are set up correctly
- Check browser console for detailed error messages
- Ensure you're logged in and have a valid session

### Issue: Images not loading

**Solution**:
- Check that `next.config.ts` has the correct `remotePatterns` configuration
- Verify the image URLs from Google Books are valid
- Try using different books with different cover images

### Issue: TypeScript errors during build

**Solution**:
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build
```

### Issue: Supabase connection errors

**Solution**:
- Verify your Supabase project is active (not paused)
- Check that environment variables are correctly set
- Ensure you're using the correct Supabase URL (with https://)
- Try regenerating your API keys in Supabase dashboard

### Getting Help

If you encounter issues not covered here:

1. Check the browser console for error messages
2. Review the [Next.js documentation](https://nextjs.org/docs)
3. Check [Supabase documentation](https://supabase.com/docs)
4. Open an issue on GitHub with:
   - Description of the problem
   - Error messages (with sensitive data removed)
   - Steps to reproduce
   - Your environment (OS, Node version, etc.)

---

## Additional Resources

- **Next.js Documentation**: [https://nextjs.org/docs](https://nextjs.org/docs)
- **Supabase Documentation**: [https://supabase.com/docs](https://supabase.com/docs)
- **Tailwind CSS Documentation**: [https://tailwindcss.com/docs](https://tailwindcss.com/docs)
- **shadcn/ui Documentation**: [https://ui.shadcn.com](https://ui.shadcn.com)
- **Google Books API Documentation**: [https://developers.google.com/books](https://developers.google.com/books)

---

**You're all set! Happy coding! 🚀📚**
