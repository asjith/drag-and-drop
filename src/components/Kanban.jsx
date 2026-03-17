import React, { useRef, useState } from "react";

const Kanban = ({ data }) => {
  const [state, setState] = useState(data);
  const draggedItem = useRef();
  const sourceContainer = useRef();
  const draggedItemIndex = useRef();

  const handleDragStart = (e, task, category) => {
    draggedItem.current = task;
    sourceContainer.current = category;

    e.target.style.opacity = "0.5";
  };

  const handleDragEnd = (e) => {
    e.target.style.opacity = "1";
  };

  const handleDrop = (e, category) => {
    const targetCategory = category;
    const sourceCategory = sourceContainer.current;
    const item = draggedItem.current;

    setState((prevState) => {
      let result = { ...prevState };
      result[sourceCategory] = result[sourceCategory].filter(
        (task) => task !== item
      );

      result[targetCategory] = [...result[targetCategory], item];

      return result;
    });
  };

  const handleDragOver = (e, category) => {
    e.preventDefault();
  };

  return (
    <div className="kanban-container">
      {Object.keys(data).map((category) => {
        return (
          <div
            key={category}
            className="category-container"
            onDrop={(e) => handleDrop(e, category)}
            onDragOver={(e) => handleDragOver(e, category)}
          >
            <h2>{category}</h2>
            {state[category].map((task, index) => {
              return (
                <div
                  key={task}
                  className="task-container"
                  draggable
                  onDragStart={(e) => handleDragStart(e, task, category, index)}
                  onDragEnd={handleDragEnd}
                >
                  {task}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

export default Kanban;
