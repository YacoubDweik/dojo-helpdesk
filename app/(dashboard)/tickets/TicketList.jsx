import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

async function getTickets() {
  await new Promise((res) => setTimeout(res, 1000));
  // This is the old code for API route handler before Supabase DB:
  // const res = await fetch("http://localhost:3000/api/tickets", {
  //   next: {
  //     revalidate: 0, // use 0 to opt out of using cache
  //   },
  // });

  // return res.json();

  /* *********************************************************** */

  // 1. Initialize the modern server client
  const supabase = await createClient();

  // 2. Fetch data directly from Supabase
  // Supabase automatically applies RLS based on the user's cookie
  const { data, error } = await supabase.from("tickets").select();

  if (error) {
    console.error("Error fetching tickets:", error.message);
    throw new Error(error.msg); // To load error.jsx
    return []; // Return an empty array so the map function doesn't crash
  }

  return data;
}

export default async function TicketList() {
  const tickets = await getTickets();

  return (
    <>
      {tickets.map((ticket) => (
        <div key={ticket.id} className="card my-5">
          <Link href={`/tickets/${ticket.id}`}>
            <h3>{ticket.title}</h3>
            <p>{ticket.body.slice(0, 200)}...</p>
            <div className={`pill ${ticket.priority}`}>{ticket.priority} priority</div>
          </Link>
        </div>
      ))}
      {tickets.length === 0 && <p className="text-center">There are no open tickets, yay!</p>}
    </>
  );
}
