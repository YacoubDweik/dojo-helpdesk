// This is the old code for API route handler before Supabase DB:

// import { NextResponse } from "next/server";

// export const dynamic = "force-dynamic";

// export async function GET() {
//   const res = await fetch("http://localhost:4000/tickets");

//   const tickets = await res.json();

//   return NextResponse.json(tickets, {
//     status: 200,
//   });
// }

/* ******************** */

import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function POST(request) {
  // 1. Parse the incoming form data
  const ticket = await request.json();

  // 2. Initialize Supabase
  const supabase = await createClient();

  // 3. Get the REAL user (Security Check)
  // In modern Supabase, getUser() is safer than getSession()
  // because it re-verifies the user with the server.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 4. If no user, return error
  if (!user) {
    return NextResponse.json({ error: "You must be logged in." }, { status: 401 });
  }

  // 5. Insert into the 'tickets' table
  const { data, error } = await supabase
    .from("tickets")
    .insert({
      ...ticket,
      user_email: user.email, // Automatically use the logged-in user's email
    })
    .select()
    .single();

  // 6. Return the response to the frontend
  return NextResponse.json({ data, error }, { status: 201 });
}
