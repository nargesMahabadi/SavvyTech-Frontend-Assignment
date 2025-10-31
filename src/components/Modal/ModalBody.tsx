import React, { type ReactNode } from "react";

type ModalBodyProps = {
  children: ReactNode;
};

export const ModalBody: React.FC<ModalBodyProps> = ({ children }) => {
  return <div className="p-6">{children}</div>;
};
