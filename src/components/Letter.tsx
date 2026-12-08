import { useState } from "react";

export default function Letter() {
  const [open, setOpen] =
    useState(false);

  return (
    <section className="section">
      <h2>My Letter</h2>

      {!open && (
        <button
          className="btn"
          onClick={() => setOpen(true)}
        >
          Open Letter ❤️
        </button>
      )}

      {open && (
        <div className="card">
          <p>Dear Priya,</p>

          <br />

          <p>
            Thank you for every smile,
            every laugh, every memory
            and every moment we've
            shared.
          </p>

          <br />

          <p>
            You make ordinary days
            feel extraordinary.
          </p>

          <br />

          <p>
            Love,
            <br />
            Neeraj ❤️
          </p>
        </div>
      )}
    </section>
  );
}