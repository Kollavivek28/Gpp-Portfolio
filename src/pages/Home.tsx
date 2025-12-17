import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { pageVariants } from "../animations/pageVariants";

export default function Home() {
  const controls = useAnimation();

  useEffect(() => {
    controls.start("animate");
  }, []);

  return (
    <motion.section
      variants={pageVariants}
      initial="initial"
      animate={controls}
      exit="exit"
      className="page"
    >
      {/* HERO */}
      <section className="section">
        <span className="badge">Full Stack • AWS • Machine Learning</span>
        <h1 style={{ fontSize: "3.8rem", lineHeight: 1.1, marginTop: "1rem" }}>
          Hi, I’m Vivek Kolla
        </h1>
        <p style={{ color: "var(--muted)", maxWidth: 700, marginTop: "1.2rem" }}>
          A Computer Science undergraduate passionate about building scalable
          web applications, cloud-native systems, and machine-learning-powered
          solutions that solve real-world problems.
        </p>
      </section>

      {/* HIGHLIGHTS */}
      <section className="grid grid-3 section">
        <div className="glass" style={{ padding: "2rem" }}>
          <h3>Clean Architecture</h3>
          <p style={{ color: "var(--muted)" }}>
            I focus on maintainable, modular codebases using reusable components,
            hooks, and centralized animation logic.
          </p>
        </div>

        <div className="glass" style={{ padding: "2rem" }}>
          <h3>Cloud-Ready Systems</h3>
          <p style={{ color: "var(--muted)" }}>
            Experience deploying applications on AWS using EC2, S3, IAM, and
            CI/CD pipelines for production-ready delivery.
          </p>
        </div>

        <div className="glass" style={{ padding: "2rem" }}>
          <h3>Problem Solver</h3>
          <p style={{ color: "var(--muted)" }}>
            Strong foundations in DSA, DBMS, and OS help me approach problems
            with efficiency and scalability in mind.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <p style={{ color: "var(--muted)" }}>
          Scroll through to explore my skills, projects, and experience.
        </p>
      </section>
    </motion.section>
  );
}
