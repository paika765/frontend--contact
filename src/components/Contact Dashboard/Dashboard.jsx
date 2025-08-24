import React, { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./sidebar";
import ContactList from "./contactList";
import AddContact from "./AddContact";

const Dashboard = () => {
  const [currentPage, setCurrentPage] = useState("view");

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/"; 
  };

  return (
    <div className="w-screen h-screen flex flex-col bg-gray-100 overflow-hidden">
      <Navbar onLogout={handleLogout} />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
        
        <div className="flex-1 p-8 bg-white overflow-y-auto">
          {currentPage === "view" ? <ContactList /> : <AddContact />}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;