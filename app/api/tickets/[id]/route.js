// This is the old code before Supabase DB:

// import { NextResponse } from "next/server";

// export async function GET(_, { params }) {
//   const { id } = await params;

//   const res = await fetch(`http://localhost:4000/tickets/${id}`);
//   const ticket = await res.json();

//   if (!res.ok) {
//     return NextResponse.json(
//       { error: "Cannot find ticket" },
//       {
//         status: 404,
//       },
//     );
//   }

//   return NextResponse.json(ticket, {
//     status: 200,
//   });
// }

/* ******************************** */

import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function DELETE(request, { params }) {
  // 1. In Next.js 16, params is a Promise. We MUST await it.
  const { id } = await params;

  // 2. Initialize the modern server-side Supabase client
  const supabase = await createClient();

  // 3. Perform the delete operation
  // Supabase RLS policies will automatically ensure only the owner can delete
  const { error } = await supabase.from("tickets").delete().eq("id", id);

  // 4. Return the response
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ message: "Ticket deleted successfully" }, { status: 200 });
}
