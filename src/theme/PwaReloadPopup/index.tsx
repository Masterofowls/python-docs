import React from "react";
import styles from "./styles.module.css";

interface Props {
  readonly onReload: () => void;
}

export default function PwaReloadPopup({ onReload }: Props): JSX.Element {
  return (
    <div className={styles.popup}>
      <span className={styles.message}>New version available!</span>
      <button className={styles.button} type="button" onClick={onReload}>
        Refresh
      </button>
    </div>
  );
}
