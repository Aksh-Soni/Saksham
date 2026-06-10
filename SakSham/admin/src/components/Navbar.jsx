import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import logo from "../assets/logo.png";

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/login');
  };

  const navClass = ({ isActive }) =>
    `text-base font-semibold tracking-wide transition ${isActive ? 'text-indigo-600' : 'text-gray-900 hover:text-indigo-600'}`;

  const links = [
    { to: '/', label: 'Create' },
    { to: '/delete', label: 'Delete' },
    { to: '/manage', label: 'Manage' },
    { to: '/users', label: 'Users Report' },
    { to: '/contacts', label: 'Inbox' },
  ];

  return (
    <div>
      <nav className="bg-white shadow-md py-4 px-8 fixed top-0 left-0 w-full z-10">
        <div className="flex items-center justify-between">
          <img src={logo} alt="Logo" className="w-40" />

          <div className="hidden md:flex space-x-8 items-center">
            {links.map(l => (
              <NavLink key={l.to} to={l.to} className={navClass}>{l.label}</NavLink>
            ))}
            <button onClick={handleLogout} className="text-base font-semibold text-gray-900 hover:text-red-600 transition">
              Logout
            </button>
          </div>

          <div className="md:hidden cursor-pointer" onClick={toggleSidebar}>
            <FaBars size={24} />
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-20 transition-all duration-300 ${isSidebarOpen ? 'block' : 'hidden'}`}
        onClick={toggleSidebar}
      />

      <div
        className={`fixed top-0 left-0 w-64 h-full bg-white shadow-md transform transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
        style={{ zIndex: 30 }}
      >
        <div className="flex justify-end p-4">
          <FaTimes size={24} className="cursor-pointer" onClick={toggleSidebar} />
        </div>
        <div className="flex flex-col p-6 space-y-2">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) =>
              `text-base font-medium py-3 px-4 rounded-lg transition ${isActive ? 'text-indigo-600 bg-indigo-50 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`
            } onClick={toggleSidebar}>{l.label}</NavLink>
          ))}
          <button onClick={handleLogout} className="text-base font-medium text-gray-600 hover:text-red-600 transition mt-2 text-left px-4 py-3">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
