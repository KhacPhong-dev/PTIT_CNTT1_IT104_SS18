import React, { useReducer } from "react";

type State = { gender: string };
type Action = { type: "SET_GENDER"; payload: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_GENDER":
      return { gender: action.payload };
    default:
      return state;
  }
}

export default function B6() {
  const [state, dispatch] = useReducer(reducer, { gender: "Nam" });

  return (
    <div style={{ padding: "20px" }}>
      <h2>Chọn giới tính:</h2>
      <label style={{ marginRight: "15px" }}>
        <input
          type="radio"
          name="gender"
          value="Nam"
          checked={state.gender === "Nam"}
          onChange={(e) =>
            dispatch({ type: "SET_GENDER", payload: e.target.value })
          }
        />
        Nam
      </label>
      <label>
        <input
          type="radio"
          name="gender"
          value="Nữ"
          checked={state.gender === "Nữ"}
          onChange={(e) =>
            dispatch({ type: "SET_GENDER", payload: e.target.value })
          }
        />
        Nữ
      </label>

      <div style={{ marginTop: "20px" }}>
        <h3>Giới tính đã chọn: {state.gender}</h3>
      </div>
    </div>
  );
}
