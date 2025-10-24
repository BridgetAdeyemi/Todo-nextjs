export type Todo = {
  id: number | string;
  title: string;
  completed?: boolean;
  local?: boolean;
};

export default Todo;
