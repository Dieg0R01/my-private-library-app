import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";

// GET /api/books - Fetch all books for the authenticated user
export async function GET() {
  try {
    const supabase = await createServerSupabaseClient();

    // Get authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Fetch user's books ordered by reading date (most recent first)
    const { data: books, error: booksError } = await supabase
      .from("books")
      .select("*")
      .eq("user_id", user.id)
      .order("reading_date", { ascending: false });

    if (booksError) {
      console.error("Error fetching books:", booksError);
      return NextResponse.json(
        { error: "Failed to fetch books" },
        { status: 500 }
      );
    }

    return NextResponse.json({ books });
  } catch (error) {
    console.error("Unexpected error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST /api/books - Create a new book
export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();

    // Get authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Parse request body
    const body = await request.json();
    const { title, author, cover_url, reading_date } = body;

    // Validate required fields
    if (!title || !author || !reading_date) {
      return NextResponse.json(
        { error: "Missing required fields: title, author, reading_date" },
        { status: 400 }
      );
    }

    // Insert new book
    const { data: book, error: insertError } = await supabase
      .from("books")
      .insert({
        user_id: user.id,
        title,
        author,
        cover_url: cover_url || null,
        reading_date,
      })
      .select()
      .single();

    if (insertError) {
      console.error("Error inserting book:", insertError);
      return NextResponse.json(
        { error: "Failed to create book" },
        { status: 500 }
      );
    }

    return NextResponse.json({ book }, { status: 201 });
  } catch (error) {
    console.error("Unexpected error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
