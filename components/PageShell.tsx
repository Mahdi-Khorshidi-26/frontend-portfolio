"use client";

import { MotionConfig } from "motion/react";
import Nav from "./Nav";
import Hero from "./Hero";
import Projects from "./Projects";
import Stack from "./Stack";
import Path from "./Path";
import Contact from "./Contact";

export default function PageShell() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Stack />
        <Path />
        <Contact />
      </main>
    </MotionConfig>
  );
}
