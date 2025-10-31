import React from "react";
import { Button } from "../Button";

type PageHeaderProps = {
  title?: string;
  onAddClick?: () => void;
};

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  onAddClick,
}) => {
  return (
    <div className="w-full max-w-4xl m-auto flex flex-col gap-1 text-left mt-5">
      <div className="flex justify-between items-end">
        <span className="text-3xl lg:text-4xl font-bold">{title ?? "Savvytech Items"}</span>

        {onAddClick && (
          <Button
            className="w-fit"
            size="lg"
            variant="primary"
            onClick={onAddClick}
          >
            Add
          </Button>
        )}
      </div>

      <span className="bg-rose-800 dark:bg-cyan-700 h-1 rounded-lg mt-1"></span>
    </div>
  );
};
