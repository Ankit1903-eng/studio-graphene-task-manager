import React from 'react';
import { AlertCircle } from 'lucide-react';

export default function ConfirmModal({ isOpen, onClose, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '400px' }}>
        <div className="modal-header" style={{ borderBottom: 'none', paddingBottom: '0.5rem' }}>
          <h2>Delete Task?</h2>
        </div>
        <div className="modal-body" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', paddingTop: '0.5rem' }}>
          <div style={{ color: 'var(--danger)', backgroundColor: 'var(--danger-subtle)', padding: '0.5rem', borderRadius: '50%', display: 'inline-flex' }}>
            <AlertCircle size={20} />
          </div>
          <div>
            <p style={{ fontSize: '0.925rem', color: 'var(--text-primary)', fontWeight: 500 }}>
              Are you sure you want to delete this task?
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              This action cannot be undone and will permanently remove the task.
            </p>
          </div>
        </div>
        <div className="modal-footer" style={{ borderTop: 'none', paddingTop: '0.5rem' }}>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm} id="confirm-delete-btn">
            Delete Task
          </button>
        </div>
      </div>
    </div>
  );
}
