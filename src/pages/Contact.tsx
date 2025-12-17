import { motion } from "framer-motion";
import { pageVariants } from "../animations/pageVariants";
import AnimatedButton from "../components/ui/AnimatedButton";

export default function Contact() {
  return (
    <motion.section
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="page"
    >
      <div
        className="glass section"
        style={{ padding: "3rem", maxWidth: 600 }}
      >
        <h2>Contact</h2>

        <p style={{ color: "var(--muted)", lineHeight: 1.8 }}>
          I’m open to internships, full-time roles, freelance projects,
          and collaborative opportunities. Feel free to reach out.
        </p>

        <div style={{ marginTop: "1.5rem", color: "var(--muted)" }}>
          <p><strong>Email:</strong> kollavivek20@gmail.com</p>
          <p><strong>GitHub:</strong> github.com/Vivekkolla28</p>
          <p><strong>LinkedIn:</strong> linkedin.com/in/vivekkolla28</p>
        </div>

        <div style={{ marginTop: "2rem" }}>
          <AnimatedButton label="Send Email" />
        </div>
      </div>
    </motion.section>
  );
}
