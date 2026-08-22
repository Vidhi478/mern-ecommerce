
import { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router";

export default function Cart() {
  const userId = localStorage.getItem("userId");
  const [cart, setCart] = useState(null);
  const navigate = useNavigate();

  const loadCart = async () => {
    if (!userId) return;

    const res = await api.get(`/cart/${userId}`);
    setCart(res.data);
  };

  useEffect(() => {
    loadCart();
  }, []);

  const removeItem = async (productId) => {
    await api.post("/cart/remove", { userId, productId });
    loadCart();
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const updateQty = async (productId, quantity) => {
    if (quantity === 0) {
      await removeItem(productId);
      return;
    }

    await api.post("/cart/update", {
      userId,
      productId,
      quantity,
    });

    loadCart();
    window.dispatchEvent(new Event("cartUpdated"));
  };

  if (!cart) {
    return (
      <div className="flex justify-center items-center h-screen text-2xl font-bold text-gray-600">
        Loading...
      </div>
    );
  }

  const total = cart.items.reduce(
    (sum, item) => sum + item.productId.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          🛒 Shopping Cart
        </h1>

        {cart.items.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
            <div className="text-7xl mb-4">🛍️</div>

            <h2 className="text-3xl font-bold text-gray-700">
              Your Cart is Empty
            </h2>

            <p className="text-gray-500 mt-3">
              Add some amazing products to your cart.
            </p>

            <button
              onClick={() => navigate("/")}
              className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">

            {/* Left Side */}
            <div className="lg:col-span-2 space-y-5">

              {cart.items.map((item) => (
                <div
                  key={item.productId._id}
                  className="bg-white rounded-2xl shadow-md p-5 flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-xl transition"
                >

                  <div className="flex items-center gap-5 w-full">

                    <div className="bg-gray-100 rounded-2xl p-3">
                      <img
                        src={item.productId.image}
                        alt={item.productId.title}
                        className="w-28 h-28 object-contain"
                      />
                    </div>

                    <div className="flex-1">
                      <h2 className="text-xl font-bold text-gray-800">
                        {item.productId.title}
                      </h2>

                      <p className="text-blue-600 text-lg font-semibold mt-2">
                        ${item.productId.price.toFixed(2)}
                      </p>

                      <button
                        onClick={() => removeItem(item.productId._id)}
                        className="mt-3 text-red-500 hover:text-red-700 font-medium"
                      >
                        🗑 Remove
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col items-center gap-4">

                    <div className="flex items-center bg-gray-100 rounded-xl overflow-hidden">

                      <button
                        onClick={() =>
                          updateQty(
                            item.productId._id,
                            item.quantity - 1
                          )
                        }
                        className="px-4 py-2 text-xl hover:bg-gray-200"
                      >
                        −
                      </button>

                      <span className="px-5 font-bold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQty(
                            item.productId._id,
                            item.quantity + 1
                          )
                        }
                        className="px-4 py-2 text-xl hover:bg-gray-200"
                      >
                        +
                      </button>
                    </div>

                    <p className="text-xl font-bold text-gray-900">
                      $
                      {(
                        item.productId.price * item.quantity
                      ).toFixed(2)}
                    </p>

                  </div>
                </div>
              ))}

            </div>

            {/* Right Side */}
            <div className="bg-white rounded-3xl shadow-lg p-6 h-fit sticky top-24">

              <h2 className="text-2xl font-bold border-b pb-4">
                Order Summary
              </h2>

              <div className="flex justify-between mt-6 text-gray-600">
                <span>Items</span>
                <span>{cart.items.length}</span>
              </div>

              <div className="flex justify-between mt-3 text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600 font-semibold">
                  FREE
                </span>
              </div>

              <div className="flex justify-between mt-3 text-gray-600">
                <span>Tax</span>
                <span>$0.00</span>
              </div>

              <hr className="my-6" />

              <div className="flex justify-between text-2xl font-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button
                onClick={() => navigate("/checkout-address")}
                className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl text-lg font-semibold transition"
              >
                Proceed to Checkout →
              </button>

            </div>

          </div>
        )}
      </div>
    </div>
  );
}