import { useEffect, useState } from "react";
import content from "../data/content";

export default function Counter() {
  const [days, setDays] = useState(0);

  useEffect(() => {
    const startDate = new Date(content.startDate);

    const diff =
      Date.now() - startDate.getTime();

    setDays(
      Math.floor(
        diff / (1000 * 60 * 60 * 24)
      )
    );
  }, []);

  return (
    <section className="section">
      <h2>Days Together</h2>

      <div className="card">
        <h1>{days}</h1>

        <p>Beautiful Days Together ❤️</p>
      </div>
    </section>
  );
}