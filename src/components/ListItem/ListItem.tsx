import React from "react";
import { Button } from "../Button";
import { TbPencil, TbTrash } from "react-icons/tb";

type Item = {
  title: string;
  subtitle: string;
  createdDate: string;
};

type ListItemProps = {
  item: Item;
  index: number;
  onEdit: (index: number) => void;
  onDelete: (index: number) => void;
};

const ListItem: React.FC<ListItemProps> = ({
  item,
  index,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="px-4 py-2 shadow-sm bg-neutral-100 dark:bg-[#3e2d3c] text-left flex justify-between items-start">
      <div>
        <h3 className="font-bold text-lg lg:text-xl">{item.title}</h3>
        <p className="text-sm lg:text-base text-neutral-600 dark:text-neutral-300">
          {item.subtitle}
        </p>
        <p className="text-xs lg:text-sm text-neutral-400 mt-1">
          Created: {item.createdDate}
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <Button
          variant="secondary"
          onClick={() => onEdit(index)}
          className="rounded-full text-xl"
        >
          <TbPencil />
        </Button>
        <Button
          variant="danger"
          onClick={() => onDelete(index)}
          className="rounded-full text-xl"
        >
          <TbTrash />
        </Button>
      </div>
    </div>
  );
};

export default ListItem;
