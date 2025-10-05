import styles from "./information.module.css";
import { store } from "../../store";

export default function Information({ currentState }) {
  const { currentPlayer, isGameEnded, isDraw } = currentState;

  const announceWinner = () => {
    if (isDraw === true && isGameEnded === true) {
      return "Ничья";
    } else if (isDraw === false && isGameEnded === true) {
      return `Победа: ${currentPlayer}`;
    } else if (isDraw === false && isGameEnded === false) {
      return `Ходит: ${currentPlayer}`;
    } else return null;
  };

  return (
    <>
      <p className={styles.information}>{announceWinner()}</p>
    </>
  );
}
