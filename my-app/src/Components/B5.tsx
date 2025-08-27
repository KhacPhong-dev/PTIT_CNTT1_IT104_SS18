import React, { useReducer } from "react";

type State = { text: string };
type Action = { type: "SET_TEXT"; payload: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_TEXT":
      return { text: action.payload };
    default:
      return state;
  }
}

export default function B5() {
  const [state, dispatch] = useReducer(reducer, { text: "" });

  return (
    <div style={{ padding: "20px" }}>
      <h2>Nhập chuỗi của bạn:</h2>
      <input
        type="text"
        value={state.text}
        onChange={(e) =>
          dispatch({ type: "SET_TEXT", payload: e.target.value })
        }
        style={{ padding: "5px", marginRight: "10px" }}
      />
      <div style={{ marginTop: "20px" }}>
        <h3>Kết quả:</h3>
        <p>{state.text}</p>
      </div>
    </div>
  );
}
