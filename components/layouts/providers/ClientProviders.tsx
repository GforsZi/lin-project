"use client";

import BlockOne from "@/components/background/Blocksone";
import GoogleTranslate from "@/components/hooks/GoogleTranslate";
import { MotionSystem } from "@/components/hooks/MotionSystem";

export function ClientProviders() {
  return (
    <>
      <BlockOne />
      <MotionSystem />
      <GoogleTranslate />
    </>
  );
}
