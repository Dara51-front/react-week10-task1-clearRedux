import { useEffect } from "react";
import styles from "./field.module.css";
import { store } from "../../store";

export default function Field({ clickCell }) {
  const { field } = store.getState();

  return (
    <div className={styles.fieldContainer}>
      {field.map((fi, index) => (
        <div
          className={styles.cellField}
          key={index}
          onClick={() => clickCell(index)}
        >
          {fi}
        </div>
      ))}
    </div>
  );
}
