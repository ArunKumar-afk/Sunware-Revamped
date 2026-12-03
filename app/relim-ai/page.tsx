import type { Metadata } from "next";
import EdgeDataClient from "@/components/EdgeDataClient";

export const metadata: Metadata = {
  // Title includes EdgeData360 for branded search coverage
  title: "Relim.ai (formerly EdgeData360) | Real-Time Edge AI Platform | Sunware Technologies",
  description: "Relim.ai is the new name for EdgeData360 by Sunware Technologies. The enterprise edge intelligence platform with 250+ connectors, AI-ready pipelines in 10 minutes, and agentic AI for industrial operations.",
  keywords: "Relim.ai, EdgeData360, formerly EdgeData360, EdgeData 360, EdgeData360 rebranded, EdgeData360 Sunware, edge AI platform, real-time edge intelligence, industrial IoT AI, data unification platform, Sunware Technologies",
  openGraph: {
    title: "Relim.ai (formerly EdgeData360) | Real-Time Edge AI by Sunware Technologies",
    description: "EdgeData360 is now Relim.ai. Same powerful edge intelligence platform — 250+ connectors, AI-ready pipelines in 10 minutes, agentic AI at the edge. By Sunware Technologies.",
    url: "https://sunwaretechnologies.com/relim-ai/",
    images: [{ url: "https://sunwaretechnologies.com/hero.png", width: 1200, height: 630, alt: "Relim.ai (formerly EdgeData360) by Sunware Technologies" }],
    type: "website",
    siteName: "Sunware Technologies",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Relim.ai (formerly EdgeData360) | Sunware Technologies",
    description: "EdgeData360 is now Relim.ai — 250+ connectors, AI-ready pipelines, agentic AI at the edge. By Sunware Technologies.",
    images: ["https://sunwaretechnologies.com/hero.png"],
    site: "@sunwaretechnologies",
    creator: "@sunwaretechnologies",
  },
  alternates: { canonical: "https://sunwaretechnologies.com/relim-ai/" },
};

// SoftwareApplication schema — alternateName catches EdgeData360 searches
const productJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Relim.ai",
  "alternateName": ["EdgeData360", "EdgeData 360", "Edge Data 360"],
  "url": "https://relim.ai",
  "sameAs": ["https://sunwaretechnologies.com/relim-ai/", "https://sunwaretechnologies.com/edgedata360/"],
  "description": "Relim.ai (formerly EdgeData360) is an enterprise real-time edge intelligence platform by Sunware Technologies. It connects 250+ industrial and enterprise data sources without custom integration code, enables AI-ready pipelines in under 10 minutes, and deploys agentic AI directly at the edge.",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Any (on-premises or cloud)",
  "offers": { "@type": "Offer", "availability": "https://schema.org/InStock" },
  "brand": { "@type": "Organization", "name": "Sunware Technologies", "url": "https://sunwaretechnologies.com" },
  "isPartOf": { "@type": "Organization", "name": "Sunware Technologies", "url": "https://sunwaretechnologies.com" },
  "featureList": ["250+ pre-built data connectors", "AI-ready pipelines in 10 minutes", "Agentic AI at the edge", "Visual AI analytics dashboard", "AI chatbot for operational data", "On-premises or cloud deployment"],
  "releaseNotes": "Formerly known as EdgeData360, rebranded to Relim.ai in 2026.",
});

export default function RelimAIPage() {
  return (
    <div>
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: productJsonLd }} />
      <EdgeDataClient
        breadcrumbItems={[
          { name: "Home", url: "https://sunwaretechnologies.com" },
          { name: "Relim.ai (formerly EdgeData360)", url: "https://sunwaretechnologies.com/relim-ai/" },
        ]}
        faqItems={[
          { q: "What is Relim.ai?", a: "Relim.ai is an enterprise real-time edge intelligence platform by Sunware Technologies. It was formerly known as EdgeData360 and was rebranded in 2026. The platform connects 250+ industrial and enterprise data sources without custom code and deploys agentic AI directly at the edge, enabling AI-ready pipelines in under 10 minutes." },
          { q: "What happened to EdgeData360?", a: "EdgeData360 has been rebranded to Relim.ai by Sunware Technologies in 2026. The product, platform, features, and team remain the same. If you are looking for EdgeData360, you have found it — it is now called Relim.ai." },
          { q: "Is EdgeData360 still available?", a: "EdgeData360 is now Relim.ai. All existing EdgeData360 customers, features, and integrations continue under the Relim.ai brand. Visit relim.ai or sunwaretechnologies.com/relim-ai for the latest information." },
          { q: "What was EdgeData360 previously called?", a: "EdgeData360 was always the original name. It has now been rebranded to Relim.ai by Sunware Technologies. The rebrand reflects the platform's expanded capabilities in AI and edge computing." },
          { q: "How many data connectors does Relim.ai (formerly EdgeData360) support?", a: "Relim.ai supports 250+ pre-built data connectors including PLCs, Historian systems, databases, REST APIs, MQTT/Sparkplug servers, and industrial protocols — all without writing custom integration code." },
          { q: "Who makes Relim.ai?", a: "Relim.ai is a product of Sunware Technologies, a global AI and data engineering company headquartered in San Jose, California, USA. Sunware Technologies also has offices in Dubai (UAE) and development centres in Chennai and Pune, India." },
        ]}
      />
    </div>
  );
}
