import type { Metadata } from "next";

// This page captures "EdgeData360" searches and passes all SEO value to /relim-ai/
export const metadata: Metadata = {
  title: "EdgeData360 is now Relim.ai | Sunware Technologies",
  description: "EdgeData360 by Sunware Technologies has been rebranded to Relim.ai. Same platform, same team, same 250+ connectors and edge AI — new name. Visit Relim.ai for the full product.",
  robots: { index: false, follow: true }, // noindex: avoid duplicate, follow: pass link equity
  alternates: { canonical: "https://sunwaretechnologies.com/relim-ai/" },
};

export default function EdgeData360Page() {
  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: "680px", margin: "120px auto", padding: "0 24px", textAlign: "center" }}>
      {/* Client-side redirect script */}
      <script
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: `setTimeout(function(){window.location.replace("/relim-ai/")},1500);` }}
      />
      {/* Visible informational content — good for users + crawlers */}
      <div style={{ background: "#fff8f0", border: "2px solid #EF7F1A", borderRadius: "16px", padding: "40px 32px" }}>
        <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔄</div>
        <h1 style={{ fontSize: "24px", fontWeight: 800, color: "#0a0f1e", marginBottom: "12px" }}>
          EdgeData360 is now <span style={{ color: "#EF7F1A" }}>Relim.ai</span>
        </h1>
        <p style={{ color: "#555", fontSize: "16px", lineHeight: "1.7", marginBottom: "24px" }}>
          EdgeData360 by Sunware Technologies has been rebranded to <strong>Relim.ai</strong>. The platform, features, 250+ connectors, and team are exactly the same — just a new name.
        </p>
        <a
          href="/relim-ai/"
          style={{ display: "inline-block", background: "#EF7F1A", color: "#fff", padding: "14px 32px", borderRadius: "50px", fontWeight: 700, fontSize: "16px", textDecoration: "none" }}
        >
          Go to Relim.ai →
        </a>
        <p style={{ color: "#999", fontSize: "13px", marginTop: "20px" }}>
          Redirecting automatically in a moment…
        </p>
      </div>
      {/* SEO text — explicitly associates EdgeData360 with Relim.ai for search engines */}
      <div style={{ marginTop: "40px", color: "#777", fontSize: "14px", lineHeight: "1.8" }}>
        <p><strong>EdgeData360</strong> (also written as Edge Data 360) is the former name of <strong>Relim.ai</strong>, a real-time edge intelligence platform built by Sunware Technologies. If you are searching for EdgeData360, its documentation, connectors, or pricing — you will find everything at <a href="/relim-ai/" style={{ color: "#EF7F1A" }}>Relim.ai</a>.</p>
      </div>
    </div>
  );
}
