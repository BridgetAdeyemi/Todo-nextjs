import React from "react";
import { Link } from "react-router-dom";

import type { FC } from "react";

const NotFound: FC = () => {
  return (
    <div className=" max-w-3xl mx-auto flex items-center justify-center  ">
      <div className=" border rounded-lg p-20 shadow shadow-gray-300 bg-white mx-1 mt-10 text-center ">
        <h1 className="text-2xl font-bold mb-4">404- Page Not Found</h1>
        <p className="mb-4 text-lg">
          The page you're looking for doesn't exist
        </p>
        <Link
          to="/"
          className="mt-6 inline-block px-4 py-2 bg-cyan-800 text-white rounded hover:bg-cyan-900"
        >
          Go back home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
