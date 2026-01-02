import axios from 'axios';
import { GoogleBooksSearchResponse, GoogleBookVolume } from './types';

const GOOGLE_BOOKS_API_BASE = 'https://www.googleapis.com/books/v1/volumes';

/**
 * Search for books using the Google Books API
 * @param query - Search query string
 * @param maxResults - Maximum number of results to return (default: 10)
 * @returns Promise with search results
 */
export async function searchGoogleBooks(
  query: string,
  maxResults: number = 10
): Promise<GoogleBookVolume[]> {
  if (!query.trim()) {
    return [];
  }

  try {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_BOOKS_API_KEY;
    const url = `${GOOGLE_BOOKS_API_BASE}`;
    
    const params: Record<string, string | number> = {
      q: query,
      maxResults,
    };

    // Add API key if available (optional but recommended for higher rate limits)
    if (apiKey) {
      params.key = apiKey;
    }

    const response = await axios.get<GoogleBooksSearchResponse>(url, { params });

    return response.data.items || [];
  } catch (error) {
    console.error('Error searching Google Books:', error);
    throw new Error('Failed to search Google Books. Please try again.');
  }
}

/**
 * Extract cover image URL from Google Book volume
 * Prefers larger thumbnail if available
 */
export function getBookCoverUrl(volume: GoogleBookVolume): string | null {
  const imageLinks = volume.volumeInfo.imageLinks;
  
  if (!imageLinks) {
    return null;
  }

  // Prefer thumbnail over smallThumbnail
  return imageLinks.thumbnail || imageLinks.smallThumbnail || null;
}

/**
 * Extract author names from Google Book volume
 * Returns comma-separated string of authors
 */
export function getBookAuthors(volume: GoogleBookVolume): string {
  const authors = volume.volumeInfo.authors;
  
  if (!authors || authors.length === 0) {
    return 'Unknown Author';
  }

  return authors.join(', ');
}
