import SubmitButton from "@/app/components/SubmitButton";
import { addTicket } from "@/app/actions/actions";

export default function CreateForm() {
  return (
    <form action={addTicket} className="w-1/2">
      <label>
        <span>Title:</span>
        <input required type="text" name="title" />
      </label>
      <label>
        <span>Body:</span>
        <textarea required name="body" />
      </label>
      <label>
        <span>Priority:</span>
        <select name="priority">
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
        </select>
      </label>
      <SubmitButton />
    </form>
  );
}

/************************************** */

// Wait, where did useState go?
// Notice that we don't need setTitle, setBody, or handleSubmit anymore.

// The name attribute on the inputs (name="title") tells the Server Action what the data is.

// The action={addTicket} handles the submission.

// The SubmitButton handles the loading UI.

// This the old code using API route handlers before server actions:

// "use client";

// import { useRouter } from "next/navigation";
// import { useState } from "react";

// export default function CreateForm() {
//   const router = useRouter();

//   const [title, setTitle] = useState("");
//   const [body, setBody] = useState("");
//   const [priority, setPriority] = useState("low");
//   const [isLoading, setIsLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     const newTicket = { title, body, priority, user_email: "mario@netninja.dev" };

//     await new Promise((res) => setTimeout(res, 1000));
//     const res = await fetch("http://localhost:3000/api/tickets", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(newTicket),
//     });

//     if (res.status === 201) {
//       const json = await res.json();

//       if (json.error) {
//         console.log(json.error.message);
//       }

//       if (json.data) {
//         router.refresh();
//         router.push("/tickets");
//       }
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="w-1/2">
//       <label>
//         <span>Title:</span>
//         <input required type="text" onChange={(e) => setTitle(e.target.value)} value={title} />
//       </label>
//       <label>
//         <span>Title:</span>
//         <textarea required onChange={(e) => setBody(e.target.value)} value={body} />
//       </label>
//       <label>
//         <span>Priority:</span>
//         <select onChange={(e) => setPriority(e.target.value)} value={priority}>
//           <option value="low">Low Priority</option>
//           <option value="medium">Medium Priority</option>
//           <option value="high">High Priority</option>
//         </select>
//       </label>
//       <button className="btn-primary" disabled={isLoading}>
//         {isLoading && <span>Adding...</span>}
//         {!isLoading && <span>Add Ticket</span>}
//       </button>
//     </form>
//   );
// }
