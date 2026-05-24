import React from 'react'
import './style/sizebtn.css'
export const Sizebtn = ({ i, j }) => {
  return (
    <div className='sizechart' >
    <span   className="spandata">
      M {j} / W {i}
    </span>
    <span className="spandata">
      M {j+0.5} / W {i+0.5}
    </span>
    </div>
    
  );
};
