# ⚡ Quick Start Guide

Get MyPrivateLibrary up and running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- A Supabase account (free at [supabase.com](https://supabase.com))

## 🚀 Setup in 5 Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and paste the contents of `supabase/schema.sql`
3. Click **Run** to create the database tables

### 3. Get Your API Keys

In your Supabase dashboard:
1. Go to **Settings** → **API**
2. Copy the **Project URL** and **anon/public key**

### 4. Configure Environment

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url-here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
NEXT_PUBLIC_GOOGLE_BOOKS_API_KEY=optional-but-recommended
```

### 5. Run the App

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

## First Time Use

1. Click **"Get Started"** on the landing page
2. Create an account with your email
3. You'll be redirected to your dashboard
4. Click **"Add Book"** to start building your library
5. Use the search to find books or enter details manually

## 🐛 Having Issues?

### "Failed to fetch books"
- Check your Supabase credentials in `.env.local`
- Make sure you ran the SQL schema in Supabase

### "Google Books search not working"
- The app works without an API key (with lower rate limits)
- To get better performance, add a Google Books API key

### Other Issues
- See [SETUP.md](./SETUP.md) for detailed troubleshooting
- Check the [README.md](./README.md) for full documentation

## 📚 Next Steps

- Read [SETUP.md](./SETUP.md) for detailed configuration
- Check [README.md](./README.md) for all features
- See [CONTRIBUTING.md](./CONTRIBUTING.md) to contribute

**Happy Reading! 📖✨**
