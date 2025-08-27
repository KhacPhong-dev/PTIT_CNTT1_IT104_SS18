import React, { useReducer, useEffect, useState } from "react";

type Task = {
  id: number;
  name: string;
};

type State = {
  tasks: Task[];
};

type Action =
  | { type: "ADD_TASK"; payload: string }
  | { type: "REMOVE_TASK"; payload: number }
  | { type: "SET_TASKS"; payload: Task[] };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_TASKS":
      return { tasks: action.payload };

    case "ADD_TASK": {
      const newTask: Task = {
        id: Date.now(),
        name: action.payload,
      };
      return { tasks: [...state.tasks, newTask] };
    }

    case "REMOVE_TASK":
      return { tasks: state.tasks.filter((t) => t.id !== action.payload) };

    default:
      return state;
  }
}

export default function B7() {
  const [state, dispatch] = useReducer(reducer, { tasks: [] });
  const [input, setInput] = useState("");

  useEffect(() => {
    const data = localStorage.getItem("tasks");
    if (data) {
      dispatch({ type: "SET_TASKS", payload: JSON.parse(data) });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(state.tasks));
  }, [state.tasks]);

  const handleAddTask = () => {
    if (input.trim() === "") return;
    dispatch({ type: "ADD_TASK", payload: input });
    setInput("");
  };

  const handleRemoveTask = (id: number) => {
    const confirmDelete = window.confirm("Bạn có chắc chắn muốn xóa công việc này?");
    if (confirmDelete) {
      dispatch({ type: "REMOVE_TASK", payload: id });
    }
  };

  return (
    <div style={{ width: "400px", margin: "20px auto", fontFamily: "sans-serif" }}>
      <input
        type="text"
        placeholder="Nhập tên công việc"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          width: "100%",
          padding: "8px",
          marginBottom: "10px",
          boxSizing: "border-box",
        }}
      />
      <ul style={{ listStyle: "none", padding: 0 }}>
        {state.tasks.map((task) => (
          <li
            key={task.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              border: "1px solid #ddd",
              padding: "8px",
              marginBottom: "5px",
            }}
          >
            {task.name}
            <button
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "4px",
                cursor: "pointer",
              }}
              onClick={() => handleRemoveTask(task.id)}
            >
              Xóa
            </button>
          </li>
        ))}
      </ul>
      <button
        onClick={handleAddTask}
        style={{
          marginTop: "10px",
          padding: "8px 15px",
          background: "blue",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Thêm
      </button>
    </div>
  );
}
