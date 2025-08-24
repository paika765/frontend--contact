import React from "react";

const Sidebar = ({ currentPage, setCurrentPage }) => {
  return (
    <div className="w-64 bg-gray-50 border-r border-gray-200 p-5 overflow-y-auto">
      <div className="flex flex-col gap-3">
        <button
          className={`px-4 py-3 rounded-lg text-left font-medium transition-colors ${
            currentPage === "view"
              ? "bg-indigo-600 text-white"
              : "bg-transparent text-gray-700 hover:bg-gray-200"
          }`}
          onClick={() => setCurrentPage("view")}
        >
          View Contacts
        </button>
        <button
          className={`px-4 py-3 rounded-lg text-left font-medium transition-colors ${
            currentPage === "add"
              ? "bg-indigo-600 text-white"
              : "bg-transparent text-gray-700 hover:bg-gray-200"
          }`}
          onClick={() => setCurrentPage("add")}
        >
          Add Contact
        </button>
      </div>
    </div>
  );
};

export default Sidebar;