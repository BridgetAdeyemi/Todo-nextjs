import type { Todo } from "../types";

export async function fetchTodos(): Promise<Todo[]> {
  try {
    const res = await fetch(`/api/todos`);
    if (!res.ok) throw new Error("Failed to fetch todos");
    const data = await res.json();
    // Data shape might be an array of todos. Return as-is.
    return data as Todo[];
  } catch {
    // Return empty array on error so UI can handle the case
    return [];
  }
}

export async function fetchTodoId(id: string): Promise<Todo | null> {
  try {
    const res = await fetch(`/api/todos/${id}`);
    if (!res.ok) return null;
    const data = await res.json();
    return data as Todo;
  } catch {
    return null;
  }
}
