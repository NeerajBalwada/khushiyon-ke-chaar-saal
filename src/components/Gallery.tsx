import content from "../data/content";

export default function Gallery() {
  return (
    <section className="section">
      <h2>Our Memories</h2>

      <div className="photo-gallery">
        {content.photos.map(
          (photo, index) => (
            <div className="photo-card" key = {index}>
            <img
              key={index}
              src={photo}
              alt={`memory-${index}`}
            />
            <p>Memory #{index +1 } 💖</p>
            </div>
          )
        )}
      </div>
    </section>
  );
}