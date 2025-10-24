import { randomUUID } from "crypto";

type Todo = {
  id: string;
  title: string;
  completed?: boolean;
};

class InMemoryTodos {
  private items: Todo[] = [];

  findAll() {
    return this.items;
  }

  findOne(id: string) {
    return this.items.find((t) => t.id === id) || null;
  }

  create(dto: Partial<Todo>) {
    const todo: Todo = {
      id: randomUUID(),
      title: dto.title || "",
      completed: !!dto.completed,
    };
    this.items.push(todo);
    return todo;
  }

  update(id: string, dto: Partial<Todo>) {
    const idx = this.items.findIndex((t) => t.id === id);
    if (idx === -1) return null;
    const existing = this.items[idx];
    const updated = { ...existing, ...dto };
    this.items[idx] = updated;
    return updated;
  }

  remove(id: string) {
    const idx = this.items.findIndex((t) => t.id === id);
    if (idx === -1) return false;
    this.items.splice(idx, 1);
    return true;
  }
}

export const todosService = new InMemoryTodos();
