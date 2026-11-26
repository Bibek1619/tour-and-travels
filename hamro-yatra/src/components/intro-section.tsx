"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { ComponentType } from "react";
import {
  Mountain,
  Compass,
  Heart,
  ArrowRight,
} from "lucide-react";
import type { IntroContent } from "@/lib/types";

const TypingText = ({
  texts,
  speed = 50,
  deleteSpeed = 30,
  pauseDuration = 1500,
}: {
  texts: string[];
  speed?: number;
  deleteSpeed?: number;
  pauseDuration?: number;
}) => {
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentText = texts[currentIndex];

  useEffect(() => {
    const resetTimer = setTimeout(() => {
      setDisplayed("");
      setIsDeleting(false);
      setStarted(false);
    }, 0);
    const startTimer = setTimeout(() => setStarted(true), 400);
    return () => {
      clearTimeout(resetTimer);
      clearTimeout(startTimer);
    };
  }, [currentIndex]);

  useEffect(() => {
    if (!started) return;

    if (!isDeleting && displayed.length < currentText.length) {
      const timer = setTimeout(() => {
        setDisplayed(currentText.slice(0, displayed.length + 1));
      }, speed);
      return () => clearTimeout(timer);
    }

    if (!isDeleting && displayed.length === currentText.length) {
      const timer = setTimeout(() => setIsDeleting(true), pauseDuration);
      return () => clearTimeout(timer);
    }

    if (isDeleting && displayed.length > 0) {
      const timer = setTimeout(() => {
        setDisplayed(currentText.slice(0, displayed.length - 1));
      }, deleteSpeed);
      return () => clearTimeout(timer);
    }

    if (isDeleting && displayed.length === 0) {
      const timer = setTimeout(() => {
        setIsDeleting(false);
        setCurrentIndex((prev) => (prev + 1) % texts.length);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [
    displayed,
    isDeleting,
    started,
    currentText,
    speed,
    deleteSpeed,
    pauseDuration,
    texts.length,
  ]);

  return (
    <span className="bg-gradient-to-r from-[#1D7447] via-[#2E9B62] to-[#125835] bg-clip-text text-transparent">
      {displayed}
      {started && (
        <span className="animate-pulse text-[#1D7447]">
          |
        </span>
      )}
    </span>
  );
};

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  Mountain,
  Compass,
  Heart,
};

const KeywordHighlight = ({ text }: { text: string }) => {
  const parts = text.split("Hamro Yatra Adventure");
  if (parts.length === 1) return <>{text}</>;
  return (
    <>
      {parts[0]}
      <strong className="font-bold text-gray-900">Hamro Yatra Adventure</strong>
      {parts.slice(1).join("Hamro Yatra Adventure")}
    </>
  );
};

export function IntroSection({ content }: { content: IntroContent }) {
  const intro = content;

  const textsArr = [
    "Your Gateway to the Majestic Himalayas",
    "Explore Nepal Like Never Before",
    "Adventure Starts With Us",
  ];

  const renderWelcomeTitle = () => {
    const parts = intro.welcomeTitle.split(intro.welcomeHighlight);
    if (parts.length === 1) {
      return intro.welcomeTitle;
    }
    return (
      <>
        {parts[0]}
        <span className="text-[#1D7447]">{intro.welcomeHighlight}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <section className="bg-[#F2F4F3] py-10 sm:py-14 md:py-16 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6 md:mb-8"
        >
          <span className="text-[#1D7447] font-bold tracking-[0.25em] uppercase text-[11px] mb-2 block">
            Authentic Nepal Journey
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-2 tracking-tight">
            {renderWelcomeTitle()}
          </h2>
          <div className="w-16 h-1 bg-[#1D7447] mx-auto mb-3 rounded-full" />
          <p className="relative text-base sm:text-lg md:text-xl font-semibold max-w-3xl mx-auto text-gray-800">
            {/* Invisible placeholder reserves height for the longest text */}
            <span aria-hidden className="invisible select-none">
              {textsArr[0]}
            </span>
            <span className="absolute inset-0">
              <TypingText
                texts={textsArr}
                speed={50}
              />
            </span>
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column - Clean Narrative on single background */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-between py-1"
          >
            <div className="space-y-3.5 text-gray-700 text-base md:text-lg leading-relaxed">
              {intro.description1 && (
                <p className="leading-relaxed">
                  <KeywordHighlight text={intro.description1} />
                </p>
              )}
              {intro.description2 && (
                <p className="leading-relaxed text-gray-600">
                  {intro.description2}
                </p>
              )}
              {intro.description3 && (
                <p className="leading-relaxed text-gray-600">
                  {intro.description3}
                </p>
              )}
            </div>

            <div className="pt-5 sm:pt-6">
              <Link
                href={intro.ctaLink}
                className="inline-flex items-center gap-2.5 bg-[#1D7447] hover:bg-[#145634] text-white px-8 py-3.5 sm:py-4 rounded-full font-bold uppercase tracking-wider text-xs shadow-lg shadow-[#1D7447]/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>{intro.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Right Column - Image & Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 relative flex flex-col h-full"
          >
            <div className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-xl h-full min-h-[320px] sm:min-h-[400px] flex flex-col justify-end">
              <Image
                src={intro.image}
                alt="Nepal Mountains - Trekking and Tours"
                width={1600}
                height={900}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

              {/* Overlay Content */}
              <div className="relative z-10 p-5 sm:p-6 text-white">
                <span className="text-emerald-400 text-[10px] font-bold uppercase tracking-[0.2em] block mb-1">
                  Why Travelers Trust Us
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold mb-3 text-white">
                  {intro.whyChooseTitle}
                </h3>
                <ul className="space-y-2">
                  {intro.highlights.map((highlight, index) => {
                    const IconComponent = iconMap[highlight.icon] || Mountain;
                    return (
                      <li key={index} className="flex items-center gap-2.5 bg-white/10 backdrop-blur-md px-3 py-2 rounded-xl border border-white/15">
                        <div className="w-6 h-6 rounded-lg bg-[#1D7447] text-white flex items-center justify-center shrink-0 shadow-sm">
                          <IconComponent className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs sm:text-sm font-medium text-white">{highlight.text}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default IntroSection;