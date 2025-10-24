import { useParams, useNavigate } from "react-router-dom";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchTodoId } from "../../utils/api";
import { RiArrowGoBackFill } from "react-icons/ri";
import { readLocalTodos } from "../../utils/localTodo";
import type { Todo } from "../../types";

const TodoDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Fetch todo details by ID
  const localTodos = readLocalTodos();
  const localTodo = localTodos.find((todo) => String(todo.id) === String(id));

  const {
    data: todo,
    isLoading,
    isError,
  } = useQuery<Todo>({
    queryKey: ["todo", id],
    queryFn: () => fetchTodoId(Number(id)),
    enabled: !localTodo, // Only fetch from API if not found in local storage
  });

  const todoDetails = localTodo || todo;

  if (isLoading && !localTodo)
    return (
      <p className="text-center text-green-800 font-semibold text-xl mt-10">
        Loading Todo...
      </p>
    );
  if (isError && !localTodo)
    return (
      <p className="text-center mt-10 text-red-600 font-semibold text-xl">
        Failed to fetch todo details
      </p>
    );
  if (!todoDetails)
    return (
      <p className="text-center mt-10 text-red-600 font-semibold text-xl">
        Todo not found
      </p>
    );

  return (
    <div>
      <div className="max-w-3xl mx-auto mt-10 py-6  bg-gray-50 rounded shadow shadow-gray-400 text-center">
        <h2 className="text-2xl font-bold mb-4 text-cyan-800">Todo Details</h2>
        <p>
          <strong>ID:</strong> {todoDetails.id}
        </p>
        <p>
          <strong>Title:</strong> {todoDetails.title}
        </p>
        <p>
          <strong>Status:</strong>{" "}
          {todoDetails.completed ? (
            <span className="text-green-700 font-semibold">Completed</span>
          ) : (
            <span className="text-red-700 font-semibold">Incomplete</span>
          )}
        </p>
        <p>
          <strong>User ID:</strong> {todoDetails.userId}
        </p>

        <button
          onClick={() => navigate(-1)}
          className="mt-6 px-4 py-2 bg-cyan-800 text-white rounded hover:bg-cyan-900 flex justify-center items-center mx-auto"
        >
          <RiArrowGoBackFill className=" mr-4 text-xl" /> Back to Todo List
        </button>
      </div>
    </div>
  );
};

export default TodoDetails;

// const TodoDetails = () => {
//   const { id } = useParams();
//   return (
//     <div className="text-center py-10">
//       <h2 className="text-xl font-semibold mb-4">Todo details</h2>
//       <p>
//         Showing details for Todo ID <strong>{id}</strong>
//       </p>
//     </div>
//   );
// };

// export default TodoDetails;
