"use client";

import { CSSProperties, ReactNode} from "react";
import styles from "./Window.module.css";

type WindowProps = {
title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  onClose: () => void;
  onFocus: () => void;
  children?: ReactNode;
};

export default function Window({
    title,
    x,
    y,
    width,
    height,
    zIndex,
    onClose,
    onFocus,
    children
}: WindowProps) {
    const style: CSSProperties = {
        left: x,
        top: y,
        width,
        height,
        zIndex,
    };
      return (
    <div className={styles.window} style={style} onMouseDown={onFocus}>
      <div className={styles.titlebar}>
        <span className={styles.titlebarText}>{title}</span>
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label={`Close ${title}`}
        >
          ×
        </button>
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}