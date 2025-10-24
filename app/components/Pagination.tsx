import React from "react";

import type { FC } from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pageChange: (page: number) => void;
}

const Pagination: FC<PaginationProps> = ({
  currentPage,
  totalPages,
  pageChange,
}) => {
  const visiblePages = 4;
  const halfVisible = Math.floor(visiblePages / 2);

  let startPage = Math.max(1, currentPage - halfVisible);
  let endPage = Math.min(totalPages, startPage + visiblePages - 1);

  if (endPage - startPage < visiblePages - 1) {
    startPage = Math.max(1, endPage - visiblePages + 1);
  }

  const pages: number[] = [];
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="flex gap-2 mt-4 justify-center flex-wrap">
      <button
        disabled={currentPage === 1}
        onClick={() => pageChange(currentPage - 1)}
        className="px-3 py-1 border rounded bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50"
      >
        Prev
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => pageChange(page)}
          className={`px-3 py-1 border rounded ${
            page === currentPage
              ? "bg-cyan-950 text-white"
              : "bg-cyan-800 text-white hover:bg-cyan-700"
          }`}
        >
          {page}
        </button>
      ))}

      <button
        disabled={currentPage === totalPages}
        onClick={() => pageChange(currentPage + 1)}
        className="px-3 py-1 border rounded bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;

// const Pagination = ({ currentPage, totalPages, pageChange }) => {
//   const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
//   return (
//     <div>
//       {pages.map((page) => (
//         <button
//           key={page}
//           onClick={() => pageChange(page)}
//           className={`px-4 py-2 border rounded ${
//             page === currentPage
//               ? "bg-cyan-950 text-white"
//               : "bg-cyan-800 text-white"
//           }`}
//         >
//           {page}
//         </button>
//       ))}
//     </div>
//   );
// };

// export default Pagination;
