import React, { useRef, useImperativeHandle, forwardRef } from "react";
import { createPortal } from "react-dom";
import './style/modal.css'
export const Modal = forwardRef(({ children }, ref) => {
  const modalRef = useRef();

  useImperativeHandle(ref, () => ({
    open() {
      modalRef.current.showModal();
    },
    close() {
      modalRef.current.close();
    },
  }));

  return createPortal(
    <dialog ref={modalRef} className="modaldata">
      {children}
    </dialog>,
    document.getElementById("modal")
  );
});
