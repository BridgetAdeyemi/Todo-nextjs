"use client";

import { useState } from "react";
import type { FC } from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { RiDeleteBin6Line } from "react-icons/ri";

interface DeleteConfirmProps {
  onDelete: () => void;
}

const DeleteConfirm: FC<DeleteConfirmProps> = ({ onDelete }) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="text-red-600 text-sm ml-2">
          <RiDeleteBin6Line />
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogTitle>Delete this todo?</DialogTitle>
        <DialogFooter className="">
          <Button
            className="mr-2"
            variant="outline"
            size="sm"
            onClick={() => setOpen(false)}
          >
            No
          </Button>
          <Button
            className="bg-red-700 text-white ml-2"
            size="sm"
            variant="default"
            onClick={() => {
              onDelete();
              setOpen(false);
            }}
          >
            Yes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteConfirm;
