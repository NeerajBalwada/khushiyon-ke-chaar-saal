import content from "../data/content";

export default function Hero() {
  return (
    <section className="hero">
      <h1>For {content.herName} ❤️</h1>

      <h2>{content.title}</h2>

      <p>{content.subtitle}</p>

      <div className="signature">
        From {content.yourName}
      </div>
    </section>
  );
}