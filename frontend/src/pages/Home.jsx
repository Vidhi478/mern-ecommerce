import { useState, useEffect } from "react";
import api from "../api/axios";
import { Link } from "react-router";
import { useNavigate } from "react-router";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const navigate = useNavigate();

  const loadProducts = async () => {
    const res = await api.get(
      `/products?search=${search}&category=${category}`
    );
    setProducts(res.data);
  };

  useEffect(() => {
    loadProducts();
  }, [search, category]);

  const addToCart = async (productId) => {
    const userId = localStorage.getItem("userId");

    if (!userId) {
      alert("Please log in to add items to your cart.");
      return;
    }

    const res = await api.post(`/cart/add`, { userId, productId });

    const total = res.data.cart.items.reduce(
      (sum, item) => sum + item.productId.price * item.quantity,
      0
    );

    localStorage.setItem("cartCount", total);
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const handleAdminClick = () => {
    const userEmail = localStorage.getItem("userEmail");

    if (userEmail === "vidhisoni597@gmail.com") {
      navigate("/admin/products");
    } else {
      alert("🔒 Admin access required to manage products");
    }
  };

  return (
    <div className="px-3 sm:px-5 md:px-6 py-4 sm:py-6">

      {/* Search & Filter Section */}
      <div className="mb-5 sm:mb-8 bg-white rounded-2xl shadow-md border border-gray-100 p-3 sm:p-5">

        <div className="flex flex-col md:flex-row gap-3 sm:gap-4 items-stretch md:items-center">

          {/* Admin Button */}
          <button
            onClick={handleAdminClick}
            title="Admin Panel"
            className="self-end md:self-auto bg-slate-700 hover:bg-slate-500 text-white 
                       px-4 py-2.5 rounded-xl shadow-md hover:shadow-lg 
                       transition duration-300"
          >
            👑
          </button>

          {/* Search */}
          <div className="relative w-full md:w-2/3">

            <span className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg sm:text-xl">
              🔍
            </span>

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-2.5 sm:py-3
                         bg-gray-50 border border-gray-200 rounded-xl
                         text-sm sm:text-base text-gray-700
                         placeholder-gray-400
                         focus:outline-none focus:border-blue-500 focus:bg-white
                         transition duration-200"
            />

          </div>

          {/* Category */}
          <div className="relative w-full md:w-1/3">

            <span className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 
                             text-gray-500 text-base sm:text-lg pointer-events-none">
              🗂️
            </span>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-2.5 sm:py-3
                         bg-gray-50 border border-gray-200 rounded-xl
                         text-sm sm:text-base text-gray-700
                         focus:outline-none focus:border-blue-500 focus:bg-white
                         transition duration-200 cursor-pointer"
            >
              <option value="">All Categories</option>
              <option value="Laptops">Laptops</option>
              <option value="Mobiles">Mobiles</option>
              <option value="Tablets">Tablets</option>
              <option value="Headphones">Headphones</option>
            </select>

          </div>

        </div>
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 lg:gap-8">

        {products.map((product) => (

          <div
            key={product._id}
            className="group relative overflow-hidden rounded-2xl sm:rounded-3xl 
                       bg-white shadow-lg hover:shadow-2xl 
                       transition-all duration-500 
                       md:hover:-translate-y-3 
                       border border-gray-100"
          >

            {/* Wishlist */}
            <button
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 
                         w-9 h-9 sm:w-10 sm:h-10 
                         rounded-full bg-white/90 backdrop-blur 
                         flex items-center justify-center 
                         shadow-md hover:bg-red-500 hover:text-white transition"
            >
              🤍
            </button>

            <Link to={`/product/${product._id}`}>

              {/* Image */}
              <div className="bg-gradient-to-br from-slate-100 via-white to-blue-50 
                              flex items-center justify-center 
                              h-48 sm:h-56 md:h-60 lg:h-64 
                              overflow-hidden">

                <img
                  src={product.image}
                  alt={product.title}
                  className="h-40 sm:h-44 md:h-48 lg:h-52 
                             max-w-[85%] object-contain
                             transition-transform duration-500
                             md:group-hover:scale-110 md:group-hover:rotate-2"
                />

              </div>

              {/* Details */}
              <div className="p-3 sm:p-4 md:p-5">

                <h2
                  className="text-base sm:text-lg font-bold text-gray-800 
                             line-clamp-2 
                             min-h-[48px] sm:h-14
                             group-hover:text-blue-600 transition"
                >
                  {product.title}
                </h2>

                <p
                  className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-gray-500 
                             line-clamp-2 
                             min-h-[32px] sm:h-10"
                >
                  {product.description}
                </p>

                {/* Price + Cart */}
                <div className="flex items-center justify-between gap-2 mt-4 sm:mt-5">

                  <p className="text-lg sm:text-xl font-extrabold text-gray-700">
                    ${product.price}
                  </p>

                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      addToCart(product._id);
                    }}
                    className="px-2.5 py-2 sm:px-4 sm:py-2 
                               rounded-lg bg-blue-600 hover:bg-blue-700 
                               text-white text-xs sm:text-sm md:text-base 
                               font-semibold shadow-md hover:shadow-lg 
                               transition duration-300 whitespace-nowrap"
                  >
                    🛒 <span className="hidden sm:inline">Add </span>
                    <span className="sm:hidden">Add</span>
                  </button>

                </div>

              </div>

            </Link>

          </div>

        ))}

      </div>
    </div>
  );
}