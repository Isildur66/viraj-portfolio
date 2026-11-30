"use client";

import { AnimatePresence, LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import type { CaseStudy } from "@/content/types";
import { CaseStudyDrawer } from "./CaseStudyDrawer";

export default function DrawerHost({ active, onClose }: { active?: CaseStudy; onClose: () => void }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <AnimatePresence>{active && <CaseStudyDrawer key={active.id} cs={active} onClose={onClose} />}</AnimatePresence>
      </MotionConfig>
    </LazyMotion>
  );
}
