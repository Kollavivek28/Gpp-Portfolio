import { motion, useReducedMotion } from "framer-motion";
import { tapButton } from "../../animations/hoverVariants";

export default function AnimatedButton({ label }: { label: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      variants={tapButton}
      whileTap={!reduceMotion ? "tap" : undefined}
      className="badge"
      style={{ padding: "0.75rem 1.5rem", cursor: "pointer" }}
    >
      {label}
    </motion.button>
  );
}
