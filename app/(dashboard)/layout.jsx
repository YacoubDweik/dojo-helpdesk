import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

// components
import Navbar from "@/app/components/Navbar";

export default async function DashboardLayout({ children }) {
  // Initiate Supabase:
  const supabase = await createClient();

  // 1. Check if the user is already authenticated
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 2. If they are not logged in, they have to login/signup first to see Dashboard pages
  if (!user) {
    redirect("/login"); //
  }

  return (
    <>
      <Navbar user={user} />
      {children}
    </>
  );
}
