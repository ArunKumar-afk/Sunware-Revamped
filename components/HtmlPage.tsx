"use client";
import { useEffect, useRef } from "react";

interface BreadcrumbItem { name: string; url: string; }
interface FaqItem { q: string; a: string; }

interface HtmlPageProps {
  content: string;
  breadcrumbItems?: BreadcrumbItem[];
  faqItems?: FaqItem[];
}

export default function HtmlPage({ content, breadcrumbItems, faqItems }: HtmlPageProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Inject BreadcrumbList JSON-LD
  useEffect(() => {
    if (!breadcrumbItems?.length) return;
    const id = "breadcrumb-ld";
    document.getElementById(id)?.remove();
    const ld = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbItems.map((item, i) => ({
        "@type": "ListItem", position: i + 1, name: item.name, item: item.url,
      })),
    };
    const s = document.createElement("script");
    s.id = id; s.type = "application/ld+json";
    s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
    return () => { document.getElementById(id)?.remove(); };
  }, [breadcrumbItems]);

  // Inject FAQPage JSON-LD
  useEffect(() => {
    if (!faqItems?.length) return;
    const id = "faq-ld";
    document.getElementById(id)?.remove();
    const ld = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    };
    const s = document.createElement("script");
    s.id = id; s.type = "application/ld+json";
    s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
    return () => { document.getElementById(id)?.remove(); };
  }, [faqItems]);

  useEffect(() => {
    if (!ref.current) return;

    // Re-initialize WOW.js animations
    setTimeout(() => {
      if ((window as any).WOW) new (window as any).WOW().init();
    }, 200);

    // Re-initialize any Swipers on the page
    setTimeout(() => {
      if ((window as any).Swiper) {
        ref.current?.querySelectorAll(".swiper:not(.swiper-initialized)").forEach((el) => {
          new (window as any).Swiper(el, {
            slidesPerView: 3,
            spaceBetween: 30,
            loop: true,
            speed: 800,
            autoplay: { delay: 3000 },
            breakpoints: { 320: { slidesPerView: 1 }, 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } },
          });
        });
      }
    }, 500);

    // Handle iframe resizing for careers portal (message-based)
    const portalIframe = ref.current.querySelector<HTMLIFrameElement>("#careers-portal-iframe");
    if (portalIframe) {
      let lastSetH = 0;
      let resizeTimer: ReturnType<typeof setTimeout> | null = null;
      const onMessage = (e: MessageEvent) => {
        if (!e.data || e.data.type !== "portal-resize") return;
        const h = parseInt(e.data.height, 10);
        if (isNaN(h) || h <= 0) return;
        const finalH = Math.min(Math.max(h + 60, 500), 4000);
        if (Math.abs(finalH - lastSetH) > 20) {
          if (resizeTimer) clearTimeout(resizeTimer);
          resizeTimer = setTimeout(() => {
            lastSetH = finalH;
            portalIframe.style.height = finalH + "px";
          }, 100);
        }
      };
      window.addEventListener("message", onMessage);
    }

    // Handle iframe resizing for careers
    const iframe = ref.current.querySelector<HTMLIFrameElement>(".careers-iframe, iframe");
    if (iframe) {
      const resizeIframe = () => {
        if (iframe.contentWindow) {
          try { iframe.style.height = iframe.contentWindow.document.body.scrollHeight + "px"; } catch {}
        }
      };
      iframe.addEventListener("load", resizeIframe);
      window.addEventListener("resize", () => { iframe.style.width = "100%"; });
    }

    // Execute inline scripts in the content
    ref.current.querySelectorAll("script").forEach((script) => {
      const newScript = document.createElement("script");
      if (script.src) { newScript.src = script.src; }
      else { newScript.textContent = script.textContent; }
      script.parentNode?.replaceChild(newScript, script);
    });

    // Domain-aware office ordering (About page)
    const officesRow = ref.current.querySelector<HTMLElement>("#offices-row");
    if (officesRow) {
      const host = window.location.hostname.toLowerCase();
      const isIndia = host.endsWith(".in");
      if (isIndia) {
        const india = officesRow.querySelector<HTMLElement>('[data-country="india"]');
        if (india) officesRow.insertBefore(india, officesRow.firstChild);
      }
    }

  }, [content]);

  return <div ref={ref} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: content }} />;
}
