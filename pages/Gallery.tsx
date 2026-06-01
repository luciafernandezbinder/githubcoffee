import { Link } from "wouter";

const images = [
  { src: "coffee1.png", alt: "Iced latte" },
  { src: "coffee2.png", alt: "Lucia, the founder", caption: "Meet the founder, Lucia, a student at the University of Washington studying Business Information Systems." },
  { src: "coffee3.png", alt: "Beachy coffee aesthetic" },
];

export default function Gallery() {
  return (
    <div
      style={{
        background: "#f6f1eb",
        color: "#333",
        minHeight: "100vh",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <div
        style={{
          width: "90%",
          maxWidth: "1200px",
          margin: "auto",
          padding: "90px 20px 100px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(2rem, 5vw, 3rem)",
            marginBottom: "24px",
            color: "#5f3d2d",
          }}
        >
          AI Coffee Creations
        </h1>

        <p
          style={{
            fontSize: "1.1rem",
            marginBottom: "70px",
            color: "#666",
          }}
        >
          A collection of dreamy California-inspired coffee visuals, generated
          with AI for the Coastal Brew experience.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "35px",
          }}
        >
          {images.map(({ src, alt, caption }) => (
            <div key={src} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
              <img
                src={`${import.meta.env.BASE_URL}${src}`}
                alt={alt}
                style={{
                  width: "100%",
                  height: "350px",
                  objectFit: "cover",
                  borderRadius: "20px",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
                  transition: "transform 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLImageElement).style.transform = "scale(1.03)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLImageElement).style.transform = "scale(1)";
                }}
              />
              {caption && (
                <p style={{ fontSize: "1rem", color: "#5f3d2d", fontStyle: "italic", margin: 0 }}>
                  {caption}
                </p>
              )}
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: "90px",
            padding: "50px 40px",
            background: "#efe8df",
            borderRadius: "24px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
          }}
        >
          <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: "#5f3d2d", marginBottom: "20px" }}>
            Our Story
          </h2>
          <p style={{ fontSize: "1.1rem", color: "#666", lineHeight: 1.9, maxWidth: "750px", margin: "0 auto" }}>
            Coastal Brew was born out of a love for two simple things — great coffee and the California coast.
            Founded by Lucia, a lifelong surfer and coffee enthusiast, we set out to create a space where the
            rhythm of the ocean meets the warmth of a perfect cup. Every drink we craft is inspired by golden
            mornings, salty air, and the unhurried pace of life by the sea. Come as you are — sandy feet welcome.
          </p>
        </div>

        <div style={{ marginTop: "70px" }}>
          <Link
            href="/"
            style={{
              display: "inline-block",
              padding: "14px 30px",
              background: "#d8a46f",
              color: "white",
              textDecoration: "none",
              borderRadius: "40px",
              fontWeight: "bold",
              fontFamily: "Arial, Helvetica, sans-serif",
              transition: "background 0.3s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "#c58d57";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "#d8a46f";
            }}
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
