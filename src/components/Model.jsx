import React from "react";

const Modal = ({ show, onClose, children }) => {
  if (!show) return null;

  return (
    <>
      {/* Overlay: click outside to close */}
      <div className="modal-overlay" onClick={onClose}></div>

      {/* Modal content */}
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>
        {children}
      </div>
    </>
  );
};

export default Modal;
