// src/Panel.jsx
import React from "react";

function Panel({ title, children, isActive, onShow }) {
  return (
    <div className="panel" style={{ marginBottom: "12px" }}>
      <h4>{title}</h4>
      {isActive ? (
        <>
          {children}
          <button onClick={onShow}>Hide</button>
        </>
      ) : (
        <button onClick={onShow}>Show</button>
      )}
    </div>
  );
}

export default Panel;
