import { Link, NavLink } from "react-router-dom";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          Color Palette
        </Link>

        <nav className={styles.navigation} aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ""}`
            }
          >
            Generator
          </NavLink>

          <NavLink
            to="/preview"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ""}`
            }
          >
            Preview
          </NavLink>
        </nav>

        <div className={styles.actions}>
          {/* Future header controls */}
        </div>
      </div>
    </header>
  );
}