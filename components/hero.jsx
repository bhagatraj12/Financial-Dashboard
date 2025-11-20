"use client"; // ✅ must be the very first line

import { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import "./hero.css"; // Import your custom CSS

// Optional: If using TypeScript, type the ref
// const imageRef = useRef<HTMLDivElement>(null);

const HeroSection = () => {
  const imageRef = useRef(null);

  useEffect(() => {
    const imageElement = imageRef.current;
    if (!imageElement) return;

    // Debounce for better performance during rapid scroll
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollPosition = window.scrollY;
          const scrollThreshold = 100;
          if (scrollPosition > scrollThreshold) {
            imageElement.classList.add("scrolled");
          } else {
            imageElement.classList.remove("scrolled");
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="pt-28 pb-20 px-4 bg-background text-foreground">
      <div className="container mx-auto text-center max-w-6xl">
        {/* Heading */}
      <h1 className="hero-title-blue text-5xl md:text-8xl lg:text-[105px] pb-6 font-extrabold leading-tight">
  Manage Your Finances <br /> with Intelligence
</h1>




        {/* Subheading */}
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          An AI-powered financial management platform that helps you track,
          analyze, and optimize your spending with real-time insights.
        </p>

        {/* Buttons */}
        <div className="flex justify-center space-x-4">
          <Link href="/dashboard">
            <Button size="lg" className="px-8 py-6 text-lg font-medium shadow-md">
              Get Started
            </Button>
          </Link>
          <Link
            href="https://youtu.be/egS6fnZAdzk?si=VCWPs_L6UcK1u83_"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              size="lg"
              variant="outline"
              className="px-8 py-6 text-lg font-medium"
            >
              Watch Demo
            </Button>
          </Link>
        </div>

        {/* Image with scroll animation */}
        <div className="mt-12 hero-image-wrapper">
          <div
            ref={imageRef}
            className="hero-image transition-all duration-500 ease-in-out"
          >
            <Image
              src="/banner (1).jpeg"
              width={1280}
              height={720}
              alt="AI-Driven Dashboard Preview"
              className="rounded-lg shadow-2xl border mx-auto w-full max-w-5xl h-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
