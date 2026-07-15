"use client";

import { motion, useReducedMotion } from "framer-motion";

export function Reveal({ children, className = "" }: Readonly<{ children: React.ReactNode; className?: string }>) {
  const reduceMotion = useReducedMotion();
  return <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: .45, ease: "easeOut" }}>{children}</motion.div>;
}
