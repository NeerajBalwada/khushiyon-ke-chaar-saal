export default function Reasons() {
    const reasons = [
      "Your smile",
      "Your kindness",
      "Your support",
      "Your honesty",
      "Your laugh",
      "Your caring heart",
    ];
  
    return (
      <section className="section">
        <h2>
          Why I Love You
        </h2>
  
        {reasons.map(
          (reason, index) => (
            <div
              key={index}
              className="card"
            >
              ❤️ {reason}
            </div>
          )
        )}
      </section>
    );
  }