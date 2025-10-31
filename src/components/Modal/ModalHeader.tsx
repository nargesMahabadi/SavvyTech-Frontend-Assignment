import React, { type ReactNode } from "react";
import { IoClose } from "react-icons/io5";

type ModalHeaderProps = {
  title: string | ReactNode;
  onClose?: () => void;
};

export const ModalHeader: React.FC<ModalHeaderProps> = ({ title, onClose }) => {
  return (
    <div className="flex justify-between items-center border-b px-6 py-4">
      <h2 className="text-black dark:text-white text-lg font-semibold">
        {title}
      </h2>
      {onClose && (
        <button
          className="text-neutral-500 hover:text-neutral-700 cursor-pointer"
          onClick={onClose}
        >
          <IoClose size={24} />
        </button>
      )}
    </div>
  );
};
