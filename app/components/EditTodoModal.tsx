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
import { CiEdit } from "react-icons/ci";

interface EditTodoModalProps {
  todo: Todo;
  onEditTodo: (todo: Todo) => void;
}

const EditTodoModal: FC<EditTodoModalProps> = ({ todo, onEditTodo }) => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [status, setStatus] = useState(
    todo.completed ? "completed" : "incomplete"
  );

  const handleTodoUpdate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onEditTodo({ ...todo, title, completed: status === "completed" });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="text-2xl">
          <CiEdit />
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader> Edit todo</DialogHeader>

        <form onSubmit={handleTodoUpdate}>
          <Input
            type="text"
            className="w-full"
            value={title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setTitle(e.target.value)
            }
          />

          <select
            className="border rounded px-4 py-2 w=full my-4"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="incomplete">Incomplete</option>
            <option value="completed">Completed</option>
          </select>
          <DialogFooter className="mt-4">
            <Button
              className="mr-2"
              variant="outline"
              size="sm"
              type="button"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button className="ml-2" type="submit" size="sm" variant="default">
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditTodoModal;
