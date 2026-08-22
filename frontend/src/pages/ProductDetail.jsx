import { useEffect, useState } from "react";
import api from "../api/axios";
import { useParams } from "react-router";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  const loadProduct = async () => {
    const res = await api.get("/products/");
    const p = res.data.find((item) => item._id === id);
    setProduct(p);
  };

  useEffect(() => {
    loadProduct();
  }, []);

  const addToCart = async () => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("Please login first");
      return;
    }

    const res = await api.post("/cart/add", {
      userId,
      productId: product._id,
    });

    const total = res.data.cart.items.reduce(
      (sum, item) => sum + item.quantity,
      0
    );

    localStorage.setItem("cartCount", total);
    window.dispatchEvent(new Event("cartUpdated"));
  };

  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
       <div className="bg-gray-100 rounded-2xl flex justify-center items-center p-8">
             <img
               src={product.image}
               alt={product.title}
               className="h-50 object-contain hover:scale-105 transition duration-300"
             />
           </div>
      <h1 className="text-2xl font-bold mt-4">{product.title}</h1>
      <p className="text-gray-700 mt-2">{product.description}</p>
       <div className="mt-6">
               <span className="text-yellow-500 text-xl">
                 ⭐⭐⭐⭐⭐
              </span>

               <span className="text-gray-500 ml-2">
                (4.9 Reviews)
               </span>
            </div>

      <h2 className="text-3xl font-bold text-gray-900 mt-8">
               ${product.price}
             </h2>

             <button
               onClick={addToCart}
               className="mt-8 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold py-4 px-6 rounded-2xl shadow-lg transition duration-300"
             >
            🛒 Add to Cart
             </button>
      <div className="mt-8 border-t pt-6 space-y-2 text-gray-600"> 
          <p>✅ Free Shipping Available</p>
              <p>🔒 Secure Payment</p>
              <p>↩️ 7 Days Easy Return</p>      
              <p>🚚 Fast Delivery</p>             
              </div>
    </div>
  );
}