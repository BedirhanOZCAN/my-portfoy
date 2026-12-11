import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

const cizgiSiniflari = [
  "fixed inset-x-0 top-0 z-[60] h-1 origin-left",
  "bg-gradient-to-r from-vurgu to-vurgu-ikincil",
].join(" ");

export default function KaydirmaIlerleme() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const springIlerleme = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className={cizgiSiniflari}
      style={{ scaleX: reduceMotion ? scrollYProgress : springIlerleme }}
    />
  );
}
