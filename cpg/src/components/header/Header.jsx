import { Link } from "react-router-dom";

import logo from "../../assets/images/logo.png";
import logoMobile from "../../assets/images/logo-mobile.png";

import iconUndo from "../../assets/images/icon-undo.svg";
import iconRedo from "../../assets/images/icon-redo.svg";
import iconCopyAll from "../../assets/images/icon-copy-all.svg";

import styles from "./Header.module.css";

export default function Header({
  onUndo,
  onRedo,
  onCopyPalette,
  canUndo = false,
  canRedo = false,
}) {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Branding */}
        <Link to="/" className={styles.logo}>
          <picture>
            <source
              media="(max-width: 768px)"
              srcSet={logoMobile}
            />
            <img
              src={logo}
              alt="Palette Generator"
              className={styles.logoImage}
            />
          </picture>
        </Link>

        {/* Palette controls */}
        <div className={styles.actions}>
          <div className={styles.historyControls}>
            <button
              type="button"
              className={styles.iconButton}
              onClick={onUndo}
              disabled={!canUndo}
              aria-label="Undo"
              title="Undo"
            >
              <img src={iconUndo} alt="" />
            </button>

            <button
              type="button"
              className={styles.iconButton}
              onClick={onRedo}
              disabled={!canRedo}
              aria-label="Redo"
              title="Redo"
            >
              <img src={iconRedo} alt="" />
            </button>
          </div>

          <div className={styles.divider} />

          <button
            type="button"
            className={styles.copyButton}
            onClick={onCopyPalette}
            aria-label="Copy palette"
            title="Copy palette"
          >
            <img src={iconCopyAll} alt="" />

            <span className={styles.copyLabel}>
              Copy Palette
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}