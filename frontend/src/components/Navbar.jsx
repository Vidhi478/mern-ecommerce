import { Link, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import api from "../api/axios";

export default function Navbar() {
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const loadCart = async () => {
      if (!userId) {
        setCartCount(0);
        return;
      }

      try {
        const res = await api.get(`/cart/${userId}`);

        const total = res.data.items.reduce(
          (sum, item) => sum + item.quantity,
          0
        );

        setCartCount(total);
      } catch (err) {
        console.log(err);
      }
    };

    loadCart();

    window.addEventListener("cartUpdated", loadCart);

    return () => {
      window.removeEventListener("cartUpdated", loadCart);
    };
  }, [userId]);

  const logout = () => {
    localStorage.clear();
    setCartCount(0);
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 bg-slate-800 shadow-lg">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-3 sm:px-5 md:px-8 py-3 sm:py-4">

        {/* Logo */}
        <Link
          to="/"
          className="text-xl sm:text-2xl md:text-3xl
                     font-extrabold
                     text-cyan-400
                     tracking-wide
                     hover:text-cyan-300
                     transition
                     whitespace-nowrap"
        >
          🛍️ MyStore
        </Link>


        {/* Right Side */}
        <div className="flex items-center gap-3 sm:gap-4 md:gap-6">

          {/* Cart */}
          <Link
            to="/cart"
            className="relative
                       text-2xl sm:text-3xl
                       hover:scale-110
                       transition"
          >
            🛒

            {cartCount > 0 && (
              <span
                className="absolute
                           -top-1.5
                           -right-2
                           bg-red-600
                           text-white
                           text-[10px] sm:text-xs
                           font-bold
                           w-5 h-5 sm:w-6 sm:h-6
                           rounded-full
                           flex items-center justify-center"
              >
                {cartCount}
              </span>
            )}
          </Link>


          {!userId ? (
            <>

              {/* Login */}
              <Link
                to="/login"
                className="text-white
                           text-sm sm:text-base
                           font-medium
                           hover:text-cyan-400
                           transition"
              >
                Login
              </Link>


              {/* Signup */}
              <Link
                to="/signup"
                className="bg-cyan-500
                           hover:bg-cyan-600
                           text-white
                           px-3 sm:px-5
                           py-1.5 sm:py-2
                           rounded-lg sm:rounded-xl
                           text-sm sm:text-base
                           font-semibold
                           transition
                           whitespace-nowrap"
              >
                Signup
              </Link>

            </>
          ) : (

            /* Logout */
            <button
              onClick={logout}
              className="bg-red-500
                         hover:bg-red-600
                         text-white
                         px-3 sm:px-5
                         py-1.5 sm:py-2
                         rounded-lg sm:rounded-xl
                         text-sm sm:text-base
                         font-semibold
                         transition
                         whitespace-nowrap"
            >
              Logout
            </button>

          )}

        </div>

      </div>
    </nav>
  );
}