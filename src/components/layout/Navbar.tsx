import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <nav className="glass" style={{ margin: "1rem", padding: "1rem 2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <strong>Vivek Kolla</strong>

        <div style={{ display: "flex", gap: "1.5rem" }}>
          {["/", "/about", "/projects", "/contact"].map((path) => (
            <motion.div key={path} whileHover={{ scale: 1.08 }}>
              <NavLink to={path} className="badge">
                {path === "/" ? "Home" : path.slice(1)}
              </NavLink>
            </motion.div>
          ))}
        </div>
      </div>
    </nav>
  );
}
