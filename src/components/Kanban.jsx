import React, { useRef, useState } from "react";

const Kanban = ({ data }) => {
  const [state, setState] = useState(data);
  const draggedItem = useRef();
  const sourceContainer = useRef();
  const dropItemAtIndex = useRef();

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

    let dropIndex = -1; //append
    if (sourceCategory === targetCategory) {
      dropIndex = dropItemAtIndex.current;
    }

    setState((prevState) => {
      let result = { ...prevState };
      result[sourceCategory] = result[sourceCategory].filter(
        (task) => task !== item
      );
      if (dropIndex === -1) {
        result[targetCategory] = [...result[targetCategory], item];
      } else {
        result[targetCategory] = [
          ...result[targetCategory].slice(0, dropIndex),
          item,
          ...result[targetCategory].slice(dropIndex)
        ];
      }

      return result;
    });
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDragOverTask = (e, index) => {
    dropItemAtIndex.current = index;
  };

  return (
    <div className="kanban-container">
      {Object.keys(data).map((category) => {
        return (
          <div
            key={category}
            className="category-container"
            onDrop={(e) => handleDrop(e, category)}
            onDragOver={handleDragOver}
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
                  onDragOver={(e) => handleDragOverTask(e, index)}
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
