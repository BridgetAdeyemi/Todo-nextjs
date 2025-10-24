"use client";

import { useState } from "react";
import type { FC } from "react";
import type { Todo } from "../types";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface AddTodoModalProps {
  onAddTodo: (todo: Todo) => void;
}

const AddTodoModal: FC<AddTodoModalProps> = ({ onAddTodo }) => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");

  const handleTodoSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim()) return;
    onAddTodo({ id: Date.now(), title, completed: false, local: true });
    setTitle("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="md" variant="default" className="bg-cyan-700 text-white">
          + Add Todo
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>Add new todo</DialogHeader>

        <form onSubmit={handleTodoSubmit}>
          <Input
            type="text"
            className="w-full"
            placeholder="type todo here..."
            value={title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setTitle(e.target.value)
            }
            autoFocus
          />

          <DialogFooter className="mt-4">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setOpen(false)}
              className="text-red-600"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              size="sm"
              variant="default"
              className="bg-cyan-800"
            >
              Add
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
export default AddTodoModal;
