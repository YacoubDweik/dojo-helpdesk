"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function addTicket(formData) {
  // 1. Convert formData to a plain object
  const ticket = Object.fromEntries(formData);

  // 2. Initialize the modern server client
  const supabase = await createClient();

  // 3. Get the REAL user (more secure than getSession)
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 4. Insert the data
  const { error } = await supabase.from("tickets").insert({
    ...ticket,
    user_email: user.email,
  });

  if (error) {
    throw new Error("Could not add the new ticket.");
  }

  // 5. Purge the cache for the tickets list and send user home
  revalidatePath("/tickets");
  redirect("/tickets");
}

export async function deleteTicket(id) {
  const supabase = await createClient();

  // 1. Perform the delete
  const { error } = await supabase.from("tickets").delete().eq("id", id);

  // 2. If there is a REAL database error, throw it here
  if (error) {
    throw new Error("Could not delete the ticket.");
  }

  // 3. If we got here, it was successful.
  // We revalidate the path first.
  // Refresh the data on the page
  revalidatePath("/tickets");
  // 4. Finally, redirect.
  // Because this is the very last line, it sends the redirect
  // signal back to Next.js properly.
  redirect("/tickets");
}
