export default function Timeline() {
    const milestones = [
      "08 Dec 2022 - Where it all started",
      "Our first adventure together",
      "Our favorite memory",
      "Countless conversations",
      "Today and Forever ❤️",
    ];
  
    return (
      <section className="section">
        <h2>Our Journey</h2>
  
        {milestones.map((item, index) => (
          <div
            key={index}
            className="card"
          >
            {item}
          </div>
        ))}
      </section>
    );
  }