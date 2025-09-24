import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const { totalItems } = useContext(CartContext);

  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold text-blue-600">
          E-Shop Clone
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/" className="text-sm">
            Products
          </Link>
          <Link to="/cart" className="text-sm relative">
            Cart
            <span className="ml-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-500 rounded-full">
              {totalItems}
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
