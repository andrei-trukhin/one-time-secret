'use client';

import React, {MouseEventHandler, useCallback, useEffect} from 'react';
import ReactDOM from 'react-dom';

export interface ModalTemplateProps {
  children: React.ReactNode;
  onClose: () => void;
  'aria-labelledby'?: string;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const ModalTemplate = ({ children, onClose, 'aria-labelledby': ariaLabelledBy }: ModalTemplateProps) => {
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const focusable = containerRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
    if (focusable && focusable.length > 0) focusable[0].focus();
    return () => {
      previousFocus?.focus();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && containerRef.current) {
        const focusable = [...containerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)];
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleOverlayClick: MouseEventHandler = useCallback((e) => {
    if (e.target === containerRef.current) onClose();
  }, [onClose]);

  return ReactDOM.createPortal(
      <div
          ref={containerRef}
          className="fixed w-full h-full inset-0 z-50 flex items-center justify-center bg-black/50 overflow-auto"
          onClick={(event) => handleOverlayClick(event)}
      >
      <div
        ref={containerRef}
        aria-modal="true"
        aria-labelledby={ariaLabelledBy}
        className="w-full max-w-lg mx-4 max-h-[90vh] flex flex-col"
      >
        {children}
      </div>
    </div>,
    document.body,
  );
};

ModalTemplate.displayName = 'ModalTemplate';
