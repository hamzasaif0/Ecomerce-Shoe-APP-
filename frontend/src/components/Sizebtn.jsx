import React from 'react'
import './style/sizebtn.css'
export const Sizebtn = ({ i, j, selected, onSelect }) => {
  return (
    <div
      className={`sizechart ${selected === j ? 'selected-size' : ''}`}
      onClick={() => onSelect(j)}
      style={{ cursor: 'pointer' }}
    >
    <span   className="spandata">
      M {j} / W {i}
    </span>
    </div>

  );
};
