import { Outlet, Link } from "react-router-dom";
// import ThemeToggle from "../ThemeToggle";

import React from "react";

import type { FC } from "react";

const MainLayout: FC = () => {
  return (
    <nav
      className="max-w-3xl mx-auto px-4 py-8 
     shadow-md rounded-lg "
    >
      <h1 className="text-4xl font-bold text-center mb-8">Todo App</h1>
      {/* <ThemeToggle /> */}
      <Outlet />
    </nav>
  );
};

export default MainLayout;
