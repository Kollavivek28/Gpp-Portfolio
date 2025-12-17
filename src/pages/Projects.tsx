import { motion } from "framer-motion";
import { pageVariants } from "../animations/pageVariants";
import AnimatedCard from "../components/ui/AnimatedCard";

export default function Projects() {
  return (
    <motion.section
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="page"
    >
      <h2 className="section">Projects</h2>

      <div className="grid grid-3">
        <AnimatedCard
          title="ShopEZ – E-commerce Platform"
          desc="A MERN + AWS based e-commerce platform with authentication,
          product management, and optimized backend APIs. Focused on
          scalability and clean architecture."
        />

        <AnimatedCard
          title="Email Aggregator"
          desc="An AI-powered email classification system that aggregates,
          categorizes, and prioritizes emails using API integrations
          and ML techniques."
        />

        <AnimatedCard
          title="Payment Fraud Detection"
          desc="A machine-learning system trained on 10,000+ transactions
          to identify fraudulent activity using classification and
          anomaly detection methods."
        />
      </div>

      <section className="section">
        <p style={{ color: "var(--muted)", maxWidth: 700 }}>
          Each project emphasizes real-world problem solving, performance,
          and maintainability rather than simple demos.
        </p>
      </section>
    </motion.section>
  );
}
