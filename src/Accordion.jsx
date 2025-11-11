// src/Accordion.jsx
import React, { useState } from "react";
import Panel from "./Panel";

function Accordion() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="accordion">
      <Panel
        title="What is React?"
        isActive={activeIndex === 0}
        onShow={() => setActiveIndex(0)}
      >
        <p>
          React is a JavaScript library for building user interfaces. It uses a
          component-based architecture.
        </p>
      </Panel>

      <Panel
        title="What is JSX?"
        isActive={activeIndex === 1}
        onShow={() => setActiveIndex(1)}
      >
        <p>
          JSX is a syntax extension that lets you write HTML-like syntax inside
          JavaScript.
        </p>
      </Panel>
    </div>
  );
}

export default Accordion;
