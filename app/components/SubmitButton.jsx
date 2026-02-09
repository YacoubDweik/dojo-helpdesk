"use client";

// No more experimental prefix!
import { useFormStatus } from "react-dom";

export default function SubmitButton() {
  // pending is true while the Server Action is running
  const { pending } = useFormStatus();

  return (
    <button disabled={pending} className="btn-primary">
      {pending ? <span>Submitting...</span> : <span>Submit</span>}
    </button>
  );
}
