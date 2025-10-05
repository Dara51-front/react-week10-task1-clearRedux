import Field from "./components/Field/Field.jsx";
import Information from "./components/Information/Information.jsx";
import Button from "./components/Button/Button.jsx";
import { useState, useEffect } from "react";
import { store } from "./store.js";
import "./App.css";

export default function App() {
  const [currentState, setCurrentState] = useState(store.getState());
  const { currentPlayer, isGameEnded, field } = currentState;

  const dispatch = store.dispatch;

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setCurrentState(store.getState());
    });

    return unsubscribe;
  }, []);

  const WIN_PATTERNS = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // Варианты побед по горизонтали
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // Варианты побед по вертикали
    [0, 4, 8],
    [2, 4, 6], // Варианты побед по диагонали
  ];

  const handleClick = () => {
    dispatch({ type: "SET_CURRENT_PLAYER", payload: "X" });
    dispatch({ type: "IS_GAME_END", payload: false });
    dispatch({ type: "IS_DRAW", payload: false });
    dispatch({
      type: "SET_FIELD",
      payload: ["", "", "", "", "", "", "", "", ""],
    });
  };

  const checkWin = (field) => {
    for (let i = 0; i < WIN_PATTERNS.length; i++) {
      let check1 = field[WIN_PATTERNS[i][0]];
      let check2 = field[WIN_PATTERNS[i][1]];
      let check3 = field[WIN_PATTERNS[i][2]];
      if (check1 === check2 && check1 === check3 && check1 !== "") {
        dispatch({ type: "SET_CURRENT_PLAYER", payload: check1 });
        dispatch({ type: "IS_GAME_END", payload: true });
        return;
      } else if (!field.includes("") && !isGameEnded) {
        dispatch({ type: "IS_GAME_END", payload: true });
        dispatch({ type: "IS_DRAW", payload: true });
      }
    }
    console.log(currentState);
  };

  const clickCell = (index) => {
    if (currentPlayer === "X" && !isGameEnded && field[index] === "") {
      dispatch({ type: "SET_CURRENT_PLAYER", payload: "O" });
    } else if (currentPlayer === "O" && !isGameEnded && field[index] === "") {
      dispatch({ type: "SET_CURRENT_PLAYER", payload: "X" });
    }
    if (field[index] === "" && !isGameEnded) {
      const newFields = field.slice();
      newFields[index] = currentPlayer;
      dispatch({ type: "SET_FIELD", payload: newFields });
      checkWin(newFields);
    }
    if (!field.includes("")) {
      dispatch({ type: "IS_GAME_END", payload: true });
    }
  };

  return (
    <>
      <Information currentState={currentState} />
      <Field clickCell={clickCell} />
      <Button handleClick={handleClick} />
    </>
  );
}
