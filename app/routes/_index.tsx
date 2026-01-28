import type { MetaFunction } from "react-router";
import Header from "~/components/layout/Header";
import Footer from "~/components/layout/Footer";
import Hero from "~/components/sections/Hero";
import About from "~/components/sections/About";
import Services from "~/components/sections/Services";
import Portfolio from "~/components/sections/Portfolio";
import Team from "~/components/sections/Team";
import WhyChooseUs from "~/components/sections/WhyChooseUs";
import FAQ from "~/components/sections/FAQ";
import Contact from "~/components/sections/Contact";
import CallToAction from "~/components/sections/CallToAction";

export default function Index() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Team />
        <WhyChooseUs />
        <FAQ />
        <CallToAction />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export const meta: MetaFunction = () => {
  return [
    { title: "Perfect Touch Decor - Premier Furniture & Interior Design | Sierra Leone" },
    { 
      name: "description", 
      content: "Transform your space with Perfect Touch Decor. Leading furniture and interior design provider in Sierra Leone. Office solutions, home décor, and complete furnishing services." 
    },
    { 
      name: "keywords", 
      content: "furniture Sierra Leone, interior design Freetown, office furniture, home décor, interior decoration" 
    },
    { property: "og:title", content: "Perfect Touch Decor - Premier Furniture & Interior Design" },
    { property: "og:description", content: "Sierra Leone's leading provider of quality furniture and interior design services." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://perfecttouchdecor.sl" },
    { property: "og:image", content: "https://perfecttouchdecor.sl/og-image.jpg" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Perfect Touch Decor - Premier Furniture & Interior Design" },
    { name: "twitter:description", content: "Transform your space with Sierra Leone's premier interior design provider." },
    { name: "twitter:image", content: "https://perfecttouchdecor.sl/twitter-image.jpg" },
  ];
};
