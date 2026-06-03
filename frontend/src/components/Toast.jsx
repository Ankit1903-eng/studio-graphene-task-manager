import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, Trash2, X } from 'lucide-react';

function Toast({ id, message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, 4000);
    return () => clearTimeout(timer);
  }, [id, onClose]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle2 size={16} className="toast-icon success" />;
      case 'completed':
        return <CheckCircle2 size={16} className="toast-icon completed" />;
      case 'error':
        return <AlertCircle size={16} className="toast-icon error" />;
      case 'info':
        return <Info size={16} className="toast-icon info" />;
      case 'restored':
        return <Info size={16} className="toast-icon restored" />;
      case 'delete':
        return <Trash2 size={16} className="toast-icon delete" />;
      default:
        return <Info size={16} className="toast-icon info" />;
    }
  };

  return (
    <div className={`toast-item toast-${type}`} role="alert">
      {getIcon()}
      <span className="toast-message">{message}</span>
      <button className="toast-close-btn" onClick={() => onClose(id)} aria-label="Close notification">
        <X size={14} />
      </button>
    </div>
  );
}

export default function ToastContainer({ toasts, onCloseToast }) {
  return (
    <div className="toast-container">
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          id={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={onCloseToast}
        />
      ))}
    </div>
  );
}
