// User type from Supabase Auth
export interface User {
  id: string;
  email: string;
  created_at?: string;
}

// Book type for our database
export interface Book {
  id: string;
  user_id: string;
  title: string;
  author: string;
  cover_url: string | null;
  reading_date: string;
  created_at?: string;
  updated_at?: string;
}

// Type for creating a new book (without id and timestamps)
export interface CreateBookInput {
  title: string;
  author: string;
  cover_url: string | null;
  reading_date: string;
}

// Type for updating a book
export interface UpdateBookInput {
  title?: string;
  author?: string;
  cover_url?: string | null;
  reading_date?: string;
}

// Google Books API types
export interface GoogleBookVolume {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    imageLinks?: {
      thumbnail?: string;
      smallThumbnail?: string;
    };
    publishedDate?: string;
    description?: string;
  };
}

export interface GoogleBooksSearchResponse {
  items?: GoogleBookVolume[];
  totalItems: number;
}

// Form state for book forms
export interface BookFormData {
  title: string;
  author: string;
  cover_url: string;
  reading_date: string;
}
