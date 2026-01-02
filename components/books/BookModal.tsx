"use client";

import { useState, useEffect } from "react";
import { Book, BookFormData } from "@/lib/types";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SearchBooks } from "./SearchBooks";
import { format } from "date-fns";

interface BookModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (bookData: BookFormData) => Promise<void>;
  book?: Book | null;
  mode: "add" | "edit";
}

export function BookModal({ isOpen, onClose, onSave, book, mode }: BookModalProps) {
  const [formData, setFormData] = useState<BookFormData>({
    title: "",
    author: "",
    cover_url: "",
    reading_date: format(new Date(), "yyyy-MM-dd"),
  });
  const [loading, setLoading] = useState(false);

  // Reset form when modal opens/closes or book changes
  useEffect(() => {
    if (isOpen && book && mode === "edit") {
      setFormData({
        title: book.title,
        author: book.author,
        cover_url: book.cover_url || "",
        reading_date: book.reading_date,
      });
    } else if (isOpen && mode === "add") {
      setFormData({
        title: "",
        author: "",
        cover_url: "",
        reading_date: format(new Date(), "yyyy-MM-dd"),
      });
    }
  }, [isOpen, book, mode]);

  const handleSelectBook = (title: string, author: string, coverUrl: string | null) => {
    setFormData((prev) => ({
      ...prev,
      title,
      author,
      cover_url: coverUrl || "",
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await onSave(formData);
      onClose();
    } catch (error) {
      console.error("Error saving book:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {mode === "add" ? "Add New Book" : "Edit Book"}
          </DialogTitle>
          <DialogDescription>
            {mode === "add" 
              ? "Search for a book or enter the details manually." 
              : "Update the book information below."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "add" && (
            <div className="space-y-2">
              <Label>Search Google Books</Label>
              <SearchBooks onSelectBook={handleSelectBook} />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter book title"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="author">Author *</Label>
            <Input
              id="author"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              placeholder="Enter author name"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cover_url">Cover Image URL</Label>
            <Input
              id="cover_url"
              value={formData.cover_url}
              onChange={(e) => setFormData({ ...formData, cover_url: e.target.value })}
              placeholder="https://example.com/cover.jpg"
              type="url"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="reading_date">Reading Date *</Label>
            <Input
              id="reading_date"
              type="date"
              value={formData.reading_date}
              onChange={(e) => setFormData({ ...formData, reading_date: e.target.value })}
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={loading}
            >
              {loading ? "Saving..." : mode === "add" ? "Add Book" : "Save Changes"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
