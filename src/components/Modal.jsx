import React, { useEffect } from 'react';

const Modal = ({ legend, isOpen, onClose }) => {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  if (!isOpen || !legend) return null;

  return (
    <div className="modal-overlay open" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose} aria-label="Cerrar modal">&times;</button>
        <h2>{legend.title}</h2>
        <div style={{height: '1rem'}}></div>
        <p className="modal-text">{legend.fullStory}</p>
      </div>
    </div>
  );
};

export default Modal;
