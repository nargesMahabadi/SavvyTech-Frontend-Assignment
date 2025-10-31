import React, { type ReactNode } from "react";

type ModalFooterProps = {
  children: ReactNode;
};

export const ModalFooter: React.FC<ModalFooterProps> = ({ children }) => {
  return (
    <div className="border-t px-6 py-4 flex justify-end gap-2">{children}</div>
  );
};
