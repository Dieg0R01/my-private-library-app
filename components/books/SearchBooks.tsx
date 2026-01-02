"use client";

import { useState, useEffect, useCallback } from "react";
import { searchGoogleBooks, getBookCoverUrl, getBookAuthors } from "@/lib/googleBooks";
import { GoogleBookVolume } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Search, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import Image from "next/image";

interface SearchBooksProps {
  onSelectBook: (title: string, author: string, coverUrl: string | null) => void;
}

export function SearchBooks({ onSelectBook }: SearchBooksProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GoogleBookVolume[]>([]);
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  // Debounce search
  const performSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      setShowResults(false);
      return;
    }

    setLoading(true);
    try {
      const books = await searchGoogleBooks(searchQuery, 5);
      setResults(books);
      setShowResults(true);
    } catch (error) {
      console.error("Search error:", error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      performSearch(query);
    }, 500); // 500ms debounce

    return () => clearTimeout(timer);
  }, [query, performSearch]);

  const handleSelectBook = (book: GoogleBookVolume) => {
    const title = book.volumeInfo.title;
    const author = getBookAuthors(book);
    const coverUrl = getBookCoverUrl(book);

    onSelectBook(title, author, coverUrl);
    setQuery("");
    setResults([]);
    setShowResults(false);
  };

  return (
    <div className="relative">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search for books by title or author..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10"
        />
        {loading && (
          <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" />
        )}
      </div>

      {showResults && results.length > 0 && (
        <Card className="absolute top-full mt-2 w-full z-50 max-h-96 overflow-y-auto">
          <div className="p-2">
            {results.map((book) => (
              <button
                key={book.id}
                onClick={() => handleSelectBook(book)}
                className="w-full flex gap-3 p-3 hover:bg-muted rounded-lg transition-colors text-left"
              >
                <div className="w-12 h-16 relative bg-muted rounded flex-shrink-0">
                  {getBookCoverUrl(book) ? (
                    <Image
                      src={getBookCoverUrl(book)!}
                      alt={book.volumeInfo.title}
                      fill
                      className="object-cover rounded"
                      sizes="48px"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs">
                      📚
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium line-clamp-1">
                    {book.volumeInfo.title}
                  </p>
                  <p className="text-sm text-muted-foreground line-clamp-1">
                    {getBookAuthors(book)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
