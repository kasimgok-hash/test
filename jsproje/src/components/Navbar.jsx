import React from 'react';
import { Link } from "react-router-dom";
import { FaBasketballBall } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="bg-blue-900 text-white p-4 flex justify-between items-center px-10">
      <div className="flex items-center gap-2 text-2xl font-bold">
        <FaBasketballBall />
        <span>B&B</span>
      </div>
      <div className="space-x-6">
        <Link to="/" className="hover:underline">Ana Sayfa</Link>
        <Link to="/sepetim" className="hover:underline">Sepetim</Link>
      </div>
    </nav>
  );
};

export default Navbar;