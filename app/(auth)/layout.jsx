import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AuthLayout({ children }) {
  // Initiate Supabase:
  const supabase = await createClient();

  // 1. Check if the user is already authenticated
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // This is a "Reverse Guard" to kick out logged in users
  // 2. If they are logged in, then they have nothing to do here
  if (user) {
    redirect("/"); //
  }

  return (
    <>
      <nav>
        <h1>Dojo Helpdesk</h1>
        <Link href="/signup">Sign up</Link>
        <Link href="/login">Login</Link>
      </nav>
      {children}
    </>
  );
}
