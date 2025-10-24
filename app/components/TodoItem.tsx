"use client";

import React from "react";
import EditTodoModal from "./EditTodoModal";
import DeleteConfirm from "./DeleteConfirm";
import type { FC } from "react";
import type { Todo } from "../types";

interface TodoItemProps {
  todo: Todo;
  onEditTodo: (todo: Todo) => void;
  onDelete: (id: number | string) => void;
}

const TodoItem: FC<TodoItemProps> = ({ todo, onEditTodo, onDelete }) => {
  return (
    <li className="flex flex-col gap-4 md:flex-row justify-between items-start md:items-center border-b py-2">
      <div className="flex flex-col">
        <span className="text-indigo-950 ">{todo.title}</span>
        {todo.local && <span className="text-sm text-gray-500">(local)</span>}
      </div>

      <div className="flex items-center gap-3">
        <span
          className={`text-sm px-2 py-1 rounded ${
            todo.completed
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {todo.completed ? "completed" : "incomplete"}
        </span>
        <>
          <EditTodoModal todo={todo} onEditTodo={onEditTodo} />
          <DeleteConfirm onDelete={() => onDelete(todo.id)} />
        </>
      </div>
    </li>
  );
};

export default TodoItem;
