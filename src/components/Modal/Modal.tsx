import React, { type ReactNode } from "react";
import { ModalHeader } from "./ModalHeader";
import { ModalBody } from "./ModalBody";

type ModalProps = {
  active: boolean;
  children: ReactNode;
  title: string;
  onClose: () => void;
};

const Modal: React.FC<ModalProps> = ({ active, children, title, onClose }) => {
  if (!active) return null;

  return (
    <div
      className="fixed inset-0 bg-black/30 dark:bg-rose-950/20 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-neutral-900 rounded-lg shadow-lg w-full max-w-3xl m-2 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <ModalHeader title={title} onClose={onClose} />
        <ModalBody>{children}</ModalBody>
      </div>
    </div>
  );
};

export default Modal;
