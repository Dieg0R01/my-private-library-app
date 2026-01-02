# 📚 MyPrivateLibrary

A beautiful, full-stack personal library management application built with Next.js 14, Supabase, and Tailwind CSS. Track your reading journey with ease!

![MyPrivateLibrary](https://img.shields.io/badge/Next.js-14+-black?style=for-the-badge&logo=next.js)
![Supabase](https://img.shields.io/badge/Supabase-Auth%20%26%20DB-green?style=for-the-badge&logo=supabase)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

- 🔐 **Secure Authentication** - Email/password authentication powered by Supabase Auth
- 📖 **Smart Book Search** - Search millions of books using Google Books API
- ➕ **Easy Book Management** - Add, edit, and delete books with a beautiful UI
- 🎨 **Modern UI** - Clean, responsive design built with shadcn/ui components
- 🌙 **Dark Mode** - Full dark mode support for comfortable reading
- 📱 **Responsive** - Works perfectly on mobile, tablet, and desktop
- 🔒 **Private & Secure** - Your library is completely private with Row Level Security (RLS)
- ⚡ **Fast & Optimized** - Built with Next.js 14 App Router for optimal performance

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Date Handling**: date-fns

### Backend
- **Database**: Supabase PostgreSQL
- **Authentication**: Supabase Auth
- **API Routes**: Next.js API Routes
- **HTTP Client**: Axios

### External APIs
- **Google Books API** - Book search and metadata

## 📁 Project Structure

```
my-private-library-app/
├── app/
│   ├── (auth)/                    # Authentication routes
│   │   ├── login/
│   │   ├── register/
│   │   └── layout.tsx
│   ├── (dashboard)/               # Protected dashboard routes
│   │   ├── dashboard/
│   │   └── layout.tsx
│   ├── api/                       # API routes
│   │   └── books/
│   │       ├── route.ts           # GET/POST books
│   │       └── [id]/route.ts      # GET/PUT/DELETE single book
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Landing page
│   └── globals.css
├── components/
│   ├── auth/                      # Authentication components
│   │   ├── LoginForm.tsx
│   │   └── RegisterForm.tsx
│   ├── books/                     # Book management components
│   │   ├── BookCard.tsx
│   │   ├── BookGrid.tsx
│   │   ├── BookModal.tsx
│   │   └── SearchBooks.tsx
│   ├── common/                    # Shared components
│   │   └── Header.tsx
│   └── ui/                        # shadcn/ui components
├── lib/
│   ├── supabase.ts               # Supabase client configuration
│   ├── googleBooks.ts            # Google Books API integration
│   ├── types.ts                  # TypeScript type definitions
│   └── utils.ts                  # Utility functions
├── .env.example                   # Environment variables template
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- A Supabase account
- (Optional) Google Books API key for higher rate limits

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd my-private-library-app
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **Project Settings** → **API** and copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon/public key` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role key` → `SUPABASE_SERVICE_ROLE_KEY`

3. Go to **SQL Editor** and run this SQL to create the books table:

```sql
-- Create books table
create table books (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  author text not null,
  cover_url text,
  reading_date date not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table books enable row level security;

-- Create policies
-- Users can view their own books
create policy "Users can view own books"
  on books for select
  using (auth.uid() = user_id);

-- Users can insert their own books
create policy "Users can insert own books"
  on books for insert
  with check (auth.uid() = user_id);

-- Users can update their own books
create policy "Users can update own books"
  on books for update
  using (auth.uid() = user_id);

-- Users can delete their own books
create policy "Users can delete own books"
  on books for delete
  using (auth.uid() = user_id);

-- Create index for faster queries
create index books_user_id_idx on books(user_id);
create index books_reading_date_idx on books(reading_date desc);
```

### 4. Get Google Books API Key (Optional)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the **Books API**
4. Go to **Credentials** → **Create Credentials** → **API Key**
5. Copy the API key

**Note**: The Google Books API works without an API key but has lower rate limits. Adding a key is recommended for production use.

### 5. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your credentials:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key

# Google Books API (optional but recommended)
NEXT_PUBLIC_GOOGLE_BOOKS_API_KEY=your-google-books-api-key
```

### 6. Run the Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 Usage Guide

### 1. Create an Account
- Navigate to the home page
- Click "Get Started" or "Sign Up"
- Enter your email and password
- You'll be automatically logged in

### 2. Add Your First Book
- Click the "Add Book" button on your dashboard
- Search for a book using the Google Books search
- Select a book from the results to auto-fill details
- Or manually enter book information
- Select the date you read it
- Click "Add Book"

### 3. Manage Your Library
- **View**: Browse your books in a responsive grid
- **Edit**: Click the "Edit" button on any book card
- **Delete**: Click the "Delete" button (with confirmation)
- Books are sorted by reading date (most recent first)

### 4. Search Books
- The search uses Google Books API
- Results appear as you type (debounced)
- Click any result to auto-populate the form
- Cover images are automatically fetched

## 🎨 Customization

### Change Theme Colors

Edit `app/globals.css` to customize the color scheme:

```css
:root {
  --primary: 222.2 47.4% 11.2%;
  --primary-foreground: 210 40% 98%;
  /* ... modify other colors */
}
```

### Add More Book Fields

1. Update the database schema in Supabase
2. Add fields to `lib/types.ts`
3. Update the `BookModal` component
4. Modify API routes to handle new fields

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables from `.env.local`
5. Deploy!

Vercel will automatically:
- Build your Next.js app
- Deploy to a global CDN
- Provide automatic HTTPS
- Set up continuous deployment

### Important: Update Supabase URL

After deployment, add your Vercel URL to Supabase:
1. Go to Supabase Dashboard → **Authentication** → **URL Configuration**
2. Add your Vercel URL to **Site URL**
3. Add `https://your-app.vercel.app/**` to **Redirect URLs**

## 🔒 Security Features

- **Row Level Security (RLS)**: Users can only access their own books
- **Server-side Authentication**: Auth checks on API routes
- **HTTPS Only**: Secure connections in production
- **Password Hashing**: Handled by Supabase Auth
- **Protected Routes**: Automatic redirects for unauthorized access

## 🐛 Troubleshooting

### "Failed to fetch books"
- Check your Supabase credentials in `.env.local`
- Verify the `books` table exists in your database
- Ensure RLS policies are set up correctly

### Google Books search not working
- The API works without a key but has lower rate limits
- Add a Google Books API key for better performance
- Check the browser console for specific error messages

### Authentication issues
- Clear browser cookies and try again
- Verify Supabase Auth is enabled in your project
- Check that email confirmations are disabled for development (or check your email)

### Dark mode not working
- The app uses Tailwind's dark mode with `class` strategy
- Ensure `globals.css` has proper dark mode variables

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Supabase](https://supabase.com/) - Open source Firebase alternative
- [shadcn/ui](https://ui.shadcn.com/) - Beautiful UI components
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Google Books API](https://developers.google.com/books) - Book data and metadata
- [Lucide](https://lucide.dev/) - Beautiful icons

## 📧 Support

For questions or issues, please open an issue on GitHub.

---

**Happy Reading! 📚✨**
