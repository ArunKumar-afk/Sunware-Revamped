import type { Metadata } from "next";
import HtmlPage from "@/components/HtmlPage";

export const metadata: Metadata = {
  title: "Retail and E-commerce - Sunware Technologies",
  description: "Technology solutions for retail and e-commerce from Sunware Technologies. Customer experience, inventory management and omnichannel platforms.",
  keywords: "retail technology, e-commerce solutions, omnichannel platform, customer experience, inventory management, Sunware Technologies",
  openGraph: {
    title: "Retail and E-commerce - Sunware Technologies",
    description: "Technology solutions for retail and e-commerce from Sunware Technologies. Customer experience, inventory management and omnichannel platforms.",
    url: "https://sunwaretechnologies.com/retail-ecommerce/",
    images: [{ url: "https://sunwaretechnologies.com/hero.png", width: 1200, height: 630, alt: "Retail & E-commerce — Sunware Technologies" }],
    type: "website",
    siteName: "Sunware Technologies",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Retail and E-commerce - Sunware Technologies",
    description: "Technology solutions for retail and e-commerce from Sunware Technologies. Customer experience, inventory management and omnichannel platforms.",
    images: ["https://sunwaretechnologies.com/hero.png"],
    site: "@sunwaretechnologies",
  },
  alternates: { canonical: "https://sunwaretechnologies.com/retail-ecommerce/" },
};

const content = `<!-- Page Hero Start -->
        <section class="story-hero" style="background: linear-gradient(rgba(10,15,30,0.3), rgba(10,15,30,0.55)), url('/images/Industries/Sunware_Industries_Retail-and-E-Commerce_Banner.png'); background-size: cover; background-position: center; padding: 40px 0 100px 0;">
                <div class="container text-center">
                        <div class="wow fadeInUp" data-wow-delay=".2s" style="margin-bottom: 30px;">
                                <a href="/" class="default_button" style="padding: 10px 25px; font-size: 14px; background: transparent; border: 1px solid #fff; color: #fff;"><i class="fal fa-long-arrow-left" style="margin-right: 8px;"></i> Back to Home</a>
                        </div>
                        <div class="wow fadeInUp" data-wow-delay=".4s">
                                <h1 style="color: #fff; font-size: clamp(2.5rem, 6vw, 4rem); margin-bottom: 20px;">Retail &amp; E-commerce</h1>
                        </div>
                        <p class="wow fadeInUp" data-wow-delay=".6s" style="font-size: 24px; max-width: 900px; margin: 0 auto; color: #ffffff; text-shadow: 0 2px 10px rgba(0,0,0,0.4);">Transforming online shopping into personalized journeys through scalable technology.</p>
                </div>
        </section>
        <!-- Page Hero End -->

        <!-- Intro Section -->
        <section class="section-padding" style="background: #fff;">
                <div class="container">
                        <div class="row al-center">
                                <div class="col-lg-6 wow fadeInLeft">
                                        <span class="subtitle">Industry Overview</span>
                                        <h2 style="font-size: 42px; font-weight: 700; margin-bottom: 25px;">Thriving in the Omni-Channel Era</h2>
                                        <p style="font-size: 18px; line-height: 1.8; color: #555;">The retail landscape is undergoing a seismic shift, with online sales projected to account for 24% of total retail sales by 2026. In this dynamic environment, we empower retailers to not only survive but thrive. We specialize in delivering IT solutions that transform online shopping experiences, optimize supply chains, and drive customer engagement.</p>
                                </div>
                                <div class="col-lg-6 wow fadeInRight">
                                        <img src="/images/Industries/Sunware_Industries_Retail-and-E-Commerce_Our_Tailored_Solutions.png" alt="Retail Transformation" style="width:100%; border-radius: 24px;">
                                </div>
                        </div>
                </div>
        </section>

        <!-- Partner With Us -->
        <section class="section-padding" style="background: #f8faff;">
                <div class="container">
                        <div class="section-title t-center mb-60 wow fadeInUp">
                                <span class="subtitle">Partner With Us To</span>
                                <h2 style="font-weight: 800;">What We Help You Achieve</h2>
                        </div>
                        <div class="row">
                                <div class="col-lg-6 col-md-6 mb-40 wow fadeInUp" data-wow-delay=".1s">
                                        <div class="culture-card" style="height:100%;">
                                                <div style="font-size: 32px; color:#EF7F1A; margin-bottom: 20px;"><i class="fas fa-shopping-cart"></i></div>
                                                <h4 style="font-weight:800; margin-bottom:15px;">Enhance the Online Shopping Experience</h4>
                                                <p style="color:#666;">Elevate your online store with intuitive navigation, personalized product recommendations, and seamless checkout processes. Our solutions can lead to a <strong>30% increase in online sales</strong> and a <strong>20% improvement in customer retention</strong>.</p>
                                        </div>
                                </div>
                                <div class="col-lg-6 col-md-6 mb-40 wow fadeInUp" data-wow-delay=".2s">
                                        <div class="culture-card" style="height:100%;">
                                                <div style="font-size: 32px; color:#EF7F1A; margin-bottom: 20px;"><i class="fas fa-truck"></i></div>
                                                <h4 style="font-weight:800; margin-bottom:15px;">Optimize Your Supply Chain</h4>
                                                <p style="color:#666;">Streamline your inventory management, order fulfilment, and logistics operations. Reduce costs by up to <strong>15%</strong> and improve delivery times by implementing our cutting-edge supply chain management solutions.</p>
                                        </div>
                                </div>
                                <div class="col-lg-6 col-md-6 mb-40 wow fadeInUp" data-wow-delay=".3s">
                                        <div class="culture-card" style="height:100%;">
                                                <div style="font-size: 32px; color:#EF7F1A; margin-bottom: 20px;"><i class="fas fa-heart"></i></div>
                                                <h4 style="font-weight:800; margin-bottom:15px;">Drive Customer Engagement</h4>
                                                <p style="color:#666;">Create personalized marketing campaigns, loyalty programs, and interactive experiences that foster customer loyalty. Boost customer engagement by up to <strong>40%</strong> and turn one-time buyers into brand advocates.</p>
                                        </div>
                                </div>
                                <div class="col-lg-6 col-md-6 mb-40 wow fadeInUp" data-wow-delay=".4s">
                                        <div class="culture-card" style="height:100%;">
                                                <div style="font-size: 32px; color:#EF7F1A; margin-bottom: 20px;"><i class="fas fa-chart-line"></i></div>
                                                <h4 style="font-weight:800; margin-bottom:15px;">Gain Data-Driven Insights</h4>
                                                <p style="color:#666;">Leverage the power of data analytics to understand customer behaviour, optimize pricing strategies, and make informed business decisions. Tailor your offerings to individual customer preferences.</p>
                                        </div>
                                </div>
                        </div>
                </div>
        </section>

        <!-- Tailored Solutions -->
        <section class="section-padding" style="background: #fff;">
                <div class="container">
                        <div class="section-title t-center mb-60 wow fadeInUp">
                                <span class="subtitle">Our Expertise</span>
                                <h2 style="color:#0a0f1e; font-weight:800;">Tailored Solutions for Retail &amp; E-Commerce</h2>
                        </div>
                        <div class="row">
                                <div class="col-lg-4 col-md-6 mb-40 wow fadeInUp" data-wow-delay=".1s">
                                        <div class="culture-card" style="background: #f8faff; border: 1px solid #edf0f3; height:100%;">
                                                <div style="font-size: 32px; color:#EF7F1A; margin-bottom: 20px;"><i class="fas fa-store"></i></div>
                                                <h4 style="color:var(--primary-color-1); font-weight:800; margin-bottom:15px;">E-Commerce Platform Development</h4>
                                                <p style="color:#666;">Build a robust and scalable online store that delivers a seamless shopping experience across all devices.</p>
                                        </div>
                                </div>
                                <div class="col-lg-4 col-md-6 mb-40 wow fadeInUp" data-wow-delay=".2s">
                                        <div class="culture-card" style="background: #f8faff; border: 1px solid #edf0f3; height:100%;">
                                                <div style="font-size: 32px; color:#EF7F1A; margin-bottom: 20px;"><i class="fas fa-sync-alt"></i></div>
                                                <h4 style="color:var(--primary-color-1); font-weight:800; margin-bottom:15px;">Omnichannel Retail Solutions</h4>
                                                <p style="color:#666;">Integrate your online and offline channels to create a cohesive customer journey and maximize sales opportunities.</p>
                                        </div>
                                </div>
                                <div class="col-lg-4 col-md-6 mb-40 wow fadeInUp" data-wow-delay=".3s">
                                        <div class="culture-card" style="background: #f8faff; border: 1px solid #edf0f3; height:100%;">
                                                <div style="font-size: 32px; color:#EF7F1A; margin-bottom: 20px;"><i class="fas fa-boxes"></i></div>
                                                <h4 style="color:var(--primary-color-1); font-weight:800; margin-bottom:15px;">Inventory Management &amp; Demand Forecasting</h4>
                                                <p style="color:#666;">Optimize your inventory levels and predict demand fluctuations to avoid stockouts and overstocks.</p>
                                        </div>
                                </div>
                                <div class="col-lg-4 col-md-6 mb-40 wow fadeInUp" data-wow-delay=".4s">
                                        <div class="culture-card" style="background: #f8faff; border: 1px solid #edf0f3; height:100%;">
                                                <div style="font-size: 32px; color:#EF7F1A; margin-bottom: 20px;"><i class="fas fa-bullseye"></i></div>
                                                <h4 style="color:var(--primary-color-1); font-weight:800; margin-bottom:15px;">Personalized Marketing &amp; Recommendations</h4>
                                                <p style="color:#666;">Deliver targeted product recommendations and promotions to individual customers, driving higher conversion rates.</p>
                                        </div>
                                </div>
                                <div class="col-lg-4 col-md-6 mb-40 wow fadeInUp" data-wow-delay=".5s">
                                        <div class="culture-card" style="background: #f8faff; border: 1px solid #edf0f3; height:100%;">
                                                <div style="font-size: 32px; color:#EF7F1A; margin-bottom: 20px;"><i class="fas fa-star"></i></div>
                                                <h4 style="color:var(--primary-color-1); font-weight:800; margin-bottom:15px;">Customer Loyalty &amp; Reward Programs</h4>
                                                <p style="color:#666;">Build long-lasting relationships with your customers by implementing loyalty programs that incentivize repeat purchases.</p>
                                        </div>
                                </div>
                        </div>
                </div>
        </section>
        
        <!-- Why Organizations Choose Us -->
        <section style="padding: 80px 0; background: #f8faff;">
                <div class="container">
                        <div class="section-title t-center mb-60 wow fadeInUp">
                                <span class="subtitle">Why Choose Sunware</span>
                                <h2 style="font-weight: 800;">Why Organizations Choose Us</h2>
                                <p style="max-width: 700px; margin: 15px auto 0; color: #666; font-size: 17px;">Three core strengths that make Sunware Technologies the partner of choice.</p>
                        </div>
                        <div class="row">
                                <div class="col-lg-4 mb-30 wow fadeInUp" data-wow-delay=".1s">
                                        <div class="culture-card" style="height:100%; text-align:center;">
                                                <div style="width:60px; height:60px; background:rgba(239,127,26,0.1); border-radius:14px; display:flex; align-items:center; justify-content:center; margin:0 auto 20px;"><i class="fal fa-microscope" style="font-size:28px; color:#EF7F1A;"></i></div>
                                                <h4 style="font-weight:800; margin-bottom:15px;">Deep Industry Expertise</h4>
                                                <p style="color:#666;">We understand the nuances of your industry landscape ? delivering tailored solutions that address your specific technical and regulatory challenges with precision.</p>
                                        </div>
                                </div>
                                <div class="col-lg-4 mb-30 wow fadeInUp" data-wow-delay=".2s">
                                        <div class="culture-card" style="height:100%; text-align:center;">
                                                <div style="width:60px; height:60px; background:rgba(239,127,26,0.1); border-radius:14px; display:flex; align-items:center; justify-content:center; margin:0 auto 20px;"><i class="fal fa-trophy" style="font-size:28px; color:#EF7F1A;"></i></div>
                                                <h4 style="font-weight:800; margin-bottom:15px;">Proven Track Record</h4>
                                                <p style="color:#666;">Our team has a successful history of delivering innovative IT solutions for leading organizations across research, operations, and commercial functions.</p>
                                        </div>
                                </div>
                                <div class="col-lg-4 mb-30 wow fadeInUp" data-wow-delay=".3s">
                                        <div class="culture-card" style="height:100%; text-align:center;">
                                                <div style="width:60px; height:60px; background:rgba(239,127,26,0.1); border-radius:14px; display:flex; align-items:center; justify-content:center; margin:0 auto 20px;"><i class="fal fa-handshake" style="font-size:28px; color:#EF7F1A;"></i></div>
                                                <h4 style="font-weight:800; margin-bottom:15px;">Client-Centric Approach</h4>
                                                <p style="color:#666;">We prioritize your goals and work collaboratively to develop solutions that align perfectly with your unique vision ? acting as a true technology partner, not just a vendor.</p>
                                        </div>
                                </div>
                        </div>
                </div>
        </section>

        <!-- Footer CTA Area Start -->
        <div class="container">
                <div class="row">
                        <div class="col-xl-12">
                                <div class="footer__cta-area mb-60">
                                        <div class="row al-center">
                                                <div class="col-xl-6 col-lg-7 lg-mb-40">
                                                        <div class="footer__cta-area-left lg-t-center">
                                                                <h2>Elevate Your Retail Experience Today</h2>
                                                        </div>
                                                </div>
                                                <div class="col-xl-6 col-lg-5">
                                                        <div class="footer__cta-area-right d-flex al-center flex-wrap jc-end lg-jc-center gap-25">
                                                                <a class="default_button" href="#" onclick="openEnquireModal(event)">Start Today<i class="flaticon-right-up"></i></a>
                                                        </div>
                                                </div>
                                        </div>
                                </div>
                        </div>
                </div>
        </div>
        <!-- Footer CTA Area End -->
        </div>`;

export default function Page() {
  return <HtmlPage content={content} breadcrumbItems={[{ name: "Home", url: "https://sunwaretechnologies.com" },
        { name: "Retail & E-commerce", url: "https://sunwaretechnologies.com/retail-ecommerce/" },]} />;
}
