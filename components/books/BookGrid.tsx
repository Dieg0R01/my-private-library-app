"use client";

import { Book } from "@/lib/types";
import { BookCard } from "./BookCard";
import { BookOpen } from "lucide-react";

interface BookGridProps {
  books: Book[];
  onEdit: (book: Book) => void;
  onDelete: (bookId: string) => void;
}

export function BookGrid({ books, onEdit, onDelete }: BookGridProps) {
  if (books.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="p-6 bg-muted rounded-full mb-4">
          <BookOpen className="h-12 w-12 text-muted-foreground" />
        </div>
        <h2 className="text-2xl font-semibold mb-2">No books yet</h2>
        <p className="text-muted-foreground max-w-md">
          Start building your library by adding your first book. 
          Click the &quot;Add Book&quot; button to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
