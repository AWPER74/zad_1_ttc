import { MAKE_MOVE, RESTART_GAME } from "./actions";

const WIN_PATTERNS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export const initialState = {
  field: Array(9).fill(""),
  currentPlayer: "X",
  isGameEnded: false,
  isDraw: false,
  winner: null,
};

export const reducer = (state = initialState, action) => {
  switch (action.type) {
    case MAKE_MOVE: {
      const { index } = action.payload;

      if (state.field[index] !== "" || state.isGameEnded || state.isDraw) {
        return state;
      }

      const newField = [...state.field];
      newField[index] = state.currentPlayer;

      const isWin = WIN_PATTERNS.some((pattern) =>
        pattern.every((i) => newField[i] === state.currentPlayer)
      );

      if (isWin) {
        return {
          ...state,
          field: newField,
          isGameEnded: true,
          winner: state.currentPlayer,
        };
      }

      const isDraw = newField.every((cell) => cell !== "");
      if (isDraw) {
        return {
          ...state,
          field: newField,
          isDraw: true,
        };
      }

      return {
        ...state,
        field: newField,
        currentPlayer: state.currentPlayer === "X" ? "O" : "X",
      };
    }

    case RESTART_GAME:
      return initialState;

    default:
      return state;
  }
};
