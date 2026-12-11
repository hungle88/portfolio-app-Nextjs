'use client';
import React, { useEffect } from 'react';
// @ts-expect-error: AOS does not provide TypeScript declarations.
import AOS from "aos";
import "aos/dist/aos.css";

function AnimationLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease',
      once: true,
      anchorPlacement: 'top-bottom',
    });
  }, []);
  return <>{children}</>;
}

export default AnimationLayout;
