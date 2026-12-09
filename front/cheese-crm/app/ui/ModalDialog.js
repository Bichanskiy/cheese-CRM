'use client';

import { useEffect, useRef } from 'react';
import '@/app/styles/forms.css';

export function ModalDialog({ title, titleId, onClose, children, className = '' }) {
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousElement = document.activeElement;
    dialog?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current?.();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (previousElement instanceof HTMLElement) previousElement.focus();
    };
  }, []);

  return (
    <div className="form-surrounding" onClick={() => onCloseRef.current?.()}>
      <section
        aria-labelledby={titleId}
        aria-modal="true"
        className={['form-bg', className].filter(Boolean).join(' ')}
        onClick={(event) => event.stopPropagation()}
        ref={dialogRef}
        role="dialog"
        tabIndex={-1}
      >
        <h2 id={titleId}>{title}</h2>
        {children}
      </section>
    </div>
  );
}
