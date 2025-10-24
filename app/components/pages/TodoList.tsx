"use client";

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Todo } from "../../types";
import { fetchTodos } from "../../utils/api";
import { readLocalTodos, saveLocalTodos } from "../../utils/localTodo";
import TodoItem from "../../components/TodoItem";
import Pagination from "../../components/Pagination";
import AddTodoModal from "../AddTodoModal";

const ITEMS_PER_PAGE = 10;
const TOTAL_API_ITEMS = 200;

const TodoList: React.FC = () => {
  // const queryClient = useQueryClient();

  const [searchItem, setSearchItem] = useState<string>("");
  const [status, setStatus] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [localTodos, setLocalTodos] = useState<Todo[]>(readLocalTodos());

  // this help to fetch API todos and update local todos
  const todosQuery = useQuery<Todo[], Error>({
    queryKey: ["todos", currentPage],
    queryFn: () => fetchTodos(currentPage, ITEMS_PER_PAGE),
  });

  const todos: Todo[] = todosQuery.data ?? [];
  const isLoading = todosQuery.isLoading;
  const isError = todosQuery.isError;

  // This helps to merge local todos with API todos
  const combinedTodos = [...localTodos, ...todos];

  //filter todos based on search and status
  const filteredTodos = combinedTodos
    .filter((t) => t.title.toLowerCase().includes(searchItem.toLowerCase()))
    .filter((todo) => {
      if (status === "all") return true;
      if (status === "completed") return todo.completed;
      if (status === "incomplete") return !todo.completed;
    });

  // CRUD
  const addTodo = (todo: Todo) => {
    const updated = [todo, ...localTodos];
    setLocalTodos(updated);
    saveLocalTodos(updated);
  };

  const editTodo = (updatedTodo: Todo) => {
    const updated = localTodos.map((todo) =>
      todo.id === updatedTodo.id ? updatedTodo : todo
    );
    setLocalTodos(updated);
    saveLocalTodos(updated);
  };

  const deleteTodo = (id: number) => {
    const updated = localTodos.filter((todo) => todo.id !== id);
    setLocalTodos(updated);
    saveLocalTodos(updated);
  };

  // const totalPages = Math.ceil(200 / ITEMS_PER_PAGE);

  // const handlePageChange = (page) => {
  //   setCurrentPage(page);
  // };

  return (
    <div className="">
      <div className=" border rounded-lg p-6 shadow shadow-gray-300 bg-white  mx-10 mt-10 max-w-full  mx-auto ">
        <div className=" bg-white dark:bg-dark-text">
          <input
            type="text"
            placeholder="Search here"
            className="w-full border rounded px-4 py-2 mb-4 "
            value={searchItem}
            onChange={(e) => setSearchItem(e.target.value)}
          />
          <select
            className="w-full border rounded  px-4 py-2"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="all">All</option>
            <option value="completed">Completed</option>
            <option value="incomplete">Incomplete</option>
          </select>
        </div>
      </div>

      <div className="flex justify-between items-center mx-10 my-2 ">
        <h2 className="text-3xl font-bold text-cyan-800 dark:text-dark-text  py-4      ">
          Todo List
        </h2>
        <AddTodoModal onAddTodo={addTodo} />
      </div>

      {isLoading && (
        <p className="text-xl font-semibold text-green-800  py-4  bg-white mx-10  max-w-full  mx-auto">
          Loading Todos...
        </p>
      )}
      {isError && (
        <p className="text-xl font-semibold text-red-700  py-4  bg-white mx-10  max-w-full  mx-auto">
          Error: Failed to fetch todo list.
        </p>
      )}
      <div className=" border rounded-lg p-6 shadow shadow-gray-300 bg-white mx-10 mt-1 max-w-full  mx-auto  ">
        {!isLoading && !isError && (
          <>
            <ul className="space-y-6 ">
              {filteredTodos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onEditTodo={editTodo}
                  onDelete={deleteTodo}
                />
              ))}
            </ul>
          </>
        )}
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={Math.ceil(TOTAL_API_ITEMS / ITEMS_PER_PAGE)}
        pageChange={setCurrentPage}
      />
    </div>
  );
};

export default TodoList;
