import React, { useState, useCallback } from "react";

export default function ColorPicker() {
  const [color, setColor] = useState<string>("");

  const handleChangeColor = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setColor(e.target.value);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Chọn một màu:</h2>
      <input type="color" value={color} onChange={handleChangeColor} />

      <div style={{ marginTop: "20px" }}>
        {color ? (
          <div>
            <p>Màu bạn đã chọn: {color}</p>
            <div
              style={{
                width: "100px",
                height: "100px",
                backgroundColor: color,
                border: "1px solid #000",
              }}
            />
          </div>
        ) : (
          <p>Chưa có màu nào được chọn</p>
        )}
      </div>
    </div>
  );
}
