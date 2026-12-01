"use client";

import React from "react";
import TumbleDeckShowcase, { type TumbleCard } from "@/components/ui/tumble-deck-showcase";

// Covers of nine templates for the Tumble Deck showcase demo
const demoCards: TumbleCard[] = [
  {
    title: "Beyond Marks and Degrees: Communication that Builds Successful Careers",
    number: "EPISODE 01",
    tag: "CAREER & COMMUNICATION",
    src: "https://img.youtube.com/vi/z3V6Rdbwy-Y/maxresdefault.jpg",
    fallbackSrc: "https://img.youtube.com/vi/z3V6Rdbwy-Y/hqdefault.jpg",
    alt: "Beyond Marks and Degrees Episode 01",
    videoUrl: "https://www.youtube.com/watch?v=z3V6Rdbwy-Y",
  },
  {
    title: "Beyond Marks and Degrees: Communication that Builds Successful Careers | Episode 02",
    number: "EPISODE 02",
    tag: "LEADERSHIP & MINDSET",
    src: "https://img.youtube.com/vi/gBi8D2Y3oHo/maxresdefault.jpg",
    fallbackSrc: "https://img.youtube.com/vi/gBi8D2Y3oHo/hqdefault.jpg",
    alt: "Beyond Marks and Degrees Episode 02",
    videoUrl: "https://www.youtube.com/watch?v=gBi8D2Y3oHo",
  },
  {
    title: "Beyond Marks and Degrees: Communication that Builds Successful Careers | Episode 03",
    number: "EPISODE 03",
    tag: "STUDENT IMPACT",
    src: "https://img.youtube.com/vi/xpb5u7toN5E/maxresdefault.jpg",
    fallbackSrc: "https://img.youtube.com/vi/xpb5u7toN5E/hqdefault.jpg",
    alt: "Beyond Marks and Degrees Episode 03",
    videoUrl: "https://www.youtube.com/watch?v=xpb5u7toN5E",
  },
  {
    title: "The 3S behind Effective Communication and Leadership | Episode 01",
    number: "EPISODE 04",
    tag: "FOUNDATIONS & CRAFT",
    src: "https://img.youtube.com/vi/zxJzWf_l3ag/maxresdefault.jpg",
    fallbackSrc: "https://img.youtube.com/vi/zxJzWf_l3ag/hqdefault.jpg",
    alt: "The 3S behind Effective Communication and Leadership Episode 01",
    videoUrl: "https://www.youtube.com/watch?v=zxJzWf_l3ag",
  },
];

export default function Demo() {
  return (
    <div className="relative w-full h-full min-h-screen bg-[#080D0B] flex flex-col justify-center">
      <TumbleDeckShowcase cards={demoCards} height="80vh" aspect={1.777} />
    </div>
  );
}
