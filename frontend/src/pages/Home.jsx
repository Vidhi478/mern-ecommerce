import { useState,useEffect } from "react";
import api from '../api/axios';
import {Link} from 'react-router';
import { useNavigate } from "react-router";

export default function Home(){
 const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const navigate = useNavigate();
  
  const loadProducts = async () => {
    const res = await api.get(`/products?search=${search}&category=${category}`);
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

  return(
     <div className="p-6">
     <div className="mb-8 bg-white rounded-2xl shadow-md border border-gray-100 p-5">

  <div className="flex flex-col md:flex-row gap-4 items-center">
<button
  onClick={handleAdminClick}
  title="Admin Panel"
  className="bg-slate-700 hover:bg-slate-500 text-white px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition duration-300"
>
  👑 
</button>
    {/* Search */}
    <div className="relative w-full md:w-2/3">

      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">
        🔍
      </span>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl
                   text-gray-700 placeholder-gray-400
                   focus:outline-none focus:border-blue-500 focus:bg-white
                   transition duration-200"
      />

    </div>

    {/* Category */}
    <div className="relative w-full md:w-1/3">

      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg pointer-events-none">
        🗂️
      </span>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl
                   text-gray-700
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

       {/* products  */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
  {products.map((product) => (
    <div
      key={product._id}
      className="group relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-gray-100"
    >
     

      {/* Wishlist Icon */}
      <button className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-md hover:bg-red-500 hover:text-white transition">
        🤍
      </button>

      <Link to={`/product/${product._id}`}>
        {/* Image */}
        <div className=" from-slate-100 via-white to-blue-50 flex items-center justify-center h-64 overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="h-52 object-contain transition-transform duration-500 group-hover:scale-110 group-hover:rotate-2"
          />
        </div>

        {/* Details */}
        <div className="p-5">
          <h2 className="text-lg font-bold text-gray-800 line-clamp-2 h-14 group-hover:text-blue-600 transition">
            {product.title}
          </h2>

          <p className="mt-2 text-sm text-gray-500 line-clamp-2 h-10">
            {product.description}
          </p>

          {/* Price + Rating */}
          <div className="flex items-center justify-between mt-5">
            <div>
              <p className="text-xl font-extrabold text-gray-700">
                ${product.price}
              </p>

            </div>

           <button
  onClick={(e) => {
    e.preventDefault();
    addToCart(product._id);
  }}
  className="px-3 py-2 sm:px-4 sm:py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base font-semibold shadow-md hover:shadow-lg transition duration-300 whitespace-nowrap"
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
  )
}