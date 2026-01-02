import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookOpen, Library, Lock, Search } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Library className="h-6 w-6" />
            <h1 className="text-xl font-bold">MyPrivateLibrary</h1>
          </div>
          <div className="flex gap-2">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/register">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center">
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex justify-center">
              <div className="p-4 bg-primary/10 rounded-full">
                <BookOpen className="h-16 w-16 text-primary" />
              </div>
            </div>
            
            <h1 className="text-5xl font-bold tracking-tight">
              Track Your Reading Journey
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              MyPrivateLibrary is your personal space to catalog and manage books you&apos;ve read. 
              Search from millions of books, track reading dates, and build your private collection.
            </p>

            <div className="flex gap-4 justify-center pt-4">
              <Link href="/register">
                <Button size="lg" className="text-lg px-8">
                  Start Your Library
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Sign In
                </Button>
              </Link>
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-8 pt-16">
              <div className="space-y-2">
                <div className="flex justify-center">
                  <Search className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Smart Search</h3>
                <p className="text-sm text-muted-foreground">
                  Find books instantly with Google Books API integration
                </p>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-center">
                  <Lock className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Private & Secure</h3>
                <p className="text-sm text-muted-foreground">
                  Your library is completely private and secure
                </p>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-center">
                  <Library className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Easy Management</h3>
                <p className="text-sm text-muted-foreground">
                  Add, edit, and organize your books effortlessly
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} MyPrivateLibrary. Built with Next.js, Supabase, and Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}
