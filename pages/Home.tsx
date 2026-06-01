import { Link } from "wouter";

export default function Home() {
  return (
    <div style={{ overflow: "hidden", color: "white" }}>
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: -2,
        }}
      >
        <source src={`${import.meta.env.BASE_URL}is451video.mp4`} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(0, 0, 0, 0.35)",
          zIndex: -1,
        }}
      />

      <div
        style={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(2.5rem, 6vw, 4rem)",
            letterSpacing: "3px",
            marginBottom: "20px",
            textShadow: "2px 2px 10px rgba(0,0,0,0.5)",
            fontFamily: "Arial, Helvetica, sans-serif",
          }}
        >
          Coastal Brew
        </h1>

        <p
          style={{
            fontSize: "clamp(1rem, 2vw, 1.3rem)",
            maxWidth: "700px",
            lineHeight: 1.6,
            marginBottom: "35px",
            textShadow: "1px 1px 8px rgba(0,0,0,0.5)",
            fontFamily: "Arial, Helvetica, sans-serif",
          }}
        >
          California-inspired coffee crafted for slow mornings, ocean air, and
          golden hour conversations.
        </p>

        <Link
          href="/gallery"
          style={{
            display: "inline-block",
            padding: "15px 35px",
            background: "#d8a46f",
            color: "white",
            textDecoration: "none",
            borderRadius: "50px",
            fontWeight: "bold",
            fontFamily: "Arial, Helvetica, sans-serif",
            transition: "background 0.3s ease, transform 0.3s ease",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.background = "#c58d57";
            (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.background = "#d8a46f";
            (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1)";
          }}
        >
          Explore Our AI Gallery
        </Link>
      </div>
    </div>
  );
}
