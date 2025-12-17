import { motion, useReducedMotion } from "framer-motion";
import { hoverCard } from "../../animations/hoverVariants";

interface AnimatedCardProps {
  title: string;
  desc: string;
}

export default function AnimatedCard({
  title,
  desc,
}: AnimatedCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={hoverCard}
      whileHover={!reduceMotion ? "hover" : undefined}
      tabIndex={0}
      className="glass"
      style={{ padding: "2rem" }}
    >
      <h3>{title}</h3>
      <p>{desc}</p>
    </motion.div>
  );
}
