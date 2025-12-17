import { motion } from "framer-motion";
import { pageVariants } from "../animations/pageVariants";
import { fadeUpVariants } from "../animations/fadeVariants";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

export default function About() {
  const section = useScrollAnimation();

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="page"
    >
      {/* ABOUT */}
      <motion.section
        ref={section.ref}
        variants={fadeUpVariants}
        initial="hidden"
        animate={section.isInView ? "visible" : "hidden"}
        className="glass section"
        style={{ padding: "3rem" }}
      >
        <h2>About Me</h2>
        <p style={{ color: "var(--muted)", lineHeight: 1.8 }}>
          I am a Computer Science undergraduate with hands-on experience in
          Full Stack development, AWS cloud services, and Machine Learning.
          I enjoy designing systems that are scalable, readable, and easy to
          maintain.
        </p>

        <p style={{ color: "var(--muted)", marginTop: "1rem", lineHeight: 1.8 }}>
          My approach combines strong computer science fundamentals with
          practical engineering skills. I value clean code, performance,
          accessibility, and thoughtful user experience.
        </p>
      </motion.section>

      {/* EDUCATION */}
      <section className="section glass" style={{ padding: "3rem" }}>
        <h2>Education</h2>
        <ul style={{ color: "var(--muted)", lineHeight: 2 }}>
          <li>
            <strong>B.Tech – Computer Science & Engineering</strong><br />
            Aditya College of Engineering and Technology (2022–2026)
          </li>
          <li>
            <strong>Intermediate (MPC)</strong><br />
            Aditya Junior College (2020–2022)
          </li>
        </ul>
      </section>

      {/* SKILLS */}
      <section className="section glass" style={{ padding: "3rem" }}>
        <h2>Technical Skills</h2>
        <p style={{ color: "var(--muted)" }}>
          <strong>Languages:</strong> Java, Python, JavaScript<br />
          <strong>Frontend:</strong> React, HTML, CSS<br />
          <strong>Backend:</strong> Node.js, Express, REST APIs<br />
          <strong>Cloud:</strong> AWS (EC2, S3, IAM, CI/CD)<br />
          <strong>Databases:</strong> MongoDB, MySQL<br />
          <strong>Core CS:</strong> DSA, DBMS, OS, OOP
        </p>
      </section>
    </motion.div>
  );
}
