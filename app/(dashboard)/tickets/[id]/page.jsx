import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import DeleteIcon from "@/app/components/DeleteIcon";

// This tells Next.js to try and fetch the page even if it wasn't pre-rendered
export const dynamicParams = true; // default val = true

// The old code before Supabase:
// SSG
// export async function generateStaticParams() {
//   const res = await fetch("http://localhost:4000/tickets");

//   const tickets = await res.json();

//   return tickets.map((ticket) => ({
//     id: ticket.id,
//   }));
// }

async function getTicket(id) {
  // The old code before Supabase:
  // const res = await fetch(`http://localhost:4000/tickets/${id}`, {
  //   next: {
  //     revalidate: 60,
  //   },
  // });

  // if (!res.ok) {
  //   notFound();
  // }

  // return res.json();

  const supabase = await createClient();

  const { data } = await supabase.from("tickets").select().eq("id", id).single();

  if (!data) {
    notFound();
  }

  return data;
}

export async function generateMetadata({ params }) {
  const { id } = await params;

  const supabase = await createClient();

  const { data: ticket } = await supabase.from("tickets").select().eq("id", id).single();

  return {
    title: `Dojo Helpdesk | ${ticket?.title || "Ticket not Found"}`,
  };
}

export default async function TicketDetails({ params }) {
  // const id = params.id
  const { id } = await params;
  const ticket = await getTicket(id);

  // Get the current user session using modern client
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main>
      <nav>
        <h2>Ticket Details</h2>
        <div className="ml-auto">
          {/* 4. Conditional Rendering: Only show if emails match */}
          {user && user.email === ticket.user_email && <DeleteIcon id={ticket.id} />}
        </div>
      </nav>
      <div className="card">
        <h3>{ticket.title}</h3>
        <small>Created by {ticket.user_email}</small>
        <p>{ticket.body}</p>
        <div className={`pill ${ticket.priority}`}>{ticket.priority} priority</div>
      </div>
    </main>
  );
}
