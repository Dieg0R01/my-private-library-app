-- MyPrivateLibrary Database Schema
-- Run this SQL in your Supabase SQL Editor

-- Create books table
create table if not exists books (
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

-- Drop existing policies if they exist (for re-running script)
drop policy if exists "Users can view own books" on books;
drop policy if exists "Users can insert own books" on books;
drop policy if exists "Users can update own books" on books;
drop policy if exists "Users can delete own books" on books;

-- Create RLS policies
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

-- Create indexes for faster queries
create index if not exists books_user_id_idx on books(user_id);
create index if not exists books_reading_date_idx on books(reading_date desc);

-- Create function to automatically update updated_at timestamp
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Create trigger to auto-update updated_at
drop trigger if exists update_books_updated_at on books;
create trigger update_books_updated_at
  before update on books
  for each row
  execute function update_updated_at_column();

-- Grant necessary permissions (usually handled automatically by Supabase)
grant usage on schema public to anon, authenticated;
grant all on books to anon, authenticated;
