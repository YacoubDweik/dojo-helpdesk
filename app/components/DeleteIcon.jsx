"use client";
import { useTransition } from "react";
import { deleteTicket } from "@/app/actions/actions";

export default function DeleteIcon({ id }) {
  let [isPending, startTransition] = useTransition();

  const handleClick = () => {
    // startTransition wraps the async server action
    startTransition(async () => {
      await deleteTicket(id);
    });
  };

  return (
    <button className="btn-primary" onClick={handleClick} disabled={isPending}>
      {isPending ? <>Deleting....</> : <>Delete Ticket</>}
    </button>
  );
}

// The old code without server actions:

// "use client";
// import { useRouter } from "next/navigation";
// import { useState } from "react";

// export default function DeleteIcon({ id }) {
//   const router = useRouter();
//   const [isLoading, setIsLoading] = useState(false);

//   const handleClick = async () => {
//     setIsLoading(true);
//     console.log("deleting id - ", id);
//     const res = await fetch(`http://localhost:3000/api/tickets/${id}`, {
//       method: "DELETE",
//     });
//     const json = await res.json();

//     if (json.error) {
//       console.log(error);
//       setIsLoading(false);
//     }
//     if (!json.error) {
//       router.refresh();
//       router.push("/tickets");
//     }
//   };

//   return (
//     <button className="btn-primary" onClick={handleClick} disabled={isLoading}>
//       {isLoading && <>Deleting....</>}
//       {!isLoading && <>Delete Ticket</>}
//     </button>
//   );
// }
