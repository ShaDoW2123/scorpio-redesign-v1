"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "system-ui, -apple-system, sans-serif",
          background: "#f7f8f7",
          color: "#1a1a19",
          display: "grid",
          minHeight: "100vh",
          placeItems: "center",
          padding: "2rem",
        }}
      >
        <main style={{ maxWidth: "520px", textAlign: "center" }}>
          <h1 style={{ fontSize: "2rem", margin: "0 0 0.75rem" }}>
            Unexpected error
          </h1>
          <p style={{ lineHeight: 1.6, color: "#585b59", margin: "0 0 1.5rem" }}>
            Please try again, or contact Scorpio Technologies at{" "}
            <a href="mailto:info@scorpiotechnologies.com">
              info@scorpiotechnologies.com
            </a>{" "}
            or <a href="tel:+919710445243">+91 97104 45243</a>.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              padding: "0.75rem 1.5rem",
              borderRadius: "9999px",
              border: 0,
              background: "#141414",
              color: "#f59e2d",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
