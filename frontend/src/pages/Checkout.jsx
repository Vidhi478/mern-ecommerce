import { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router";

export default function Checkout() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [cart, setCart] = useState(null);

  useEffect(() => {
    if (!userId) return;

    api.get(`/cart/${userId}`).then((res) => setCart(res.data));

    api.get(`/address/${userId}`).then((res) => {
      setAddresses(res.data);
      setSelectedAddress(res.data[0]);
    });
  }, []);

  if (!cart) {
    return (
      <div className="min-h-screen flex justify-center items-center text-2xl font-semibold text-gray-600">
        Loading...
      </div>
    );
  }

  const total = cart.items.reduce(
    (sum, item) => sum + item.productId.price * item.quantity,
    0
  );

  const placeOrder = async () => {
    if (!selectedAddress) {
      alert("Please select address");
      return;
    }

    const res = await api.post("/order/place", {
      userId,
      address: selectedAddress,
    });

    navigate(`/order-success/${res.data.orderId}`);
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          🧾 Checkout
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Left Side */}
          <div className="lg:col-span-2">

            <div className="bg-white rounded-3xl shadow-lg p-6">

              <h2 className="text-2xl font-bold mb-6">
                🏠 Delivery Address
              </h2>

              <div className="space-y-4">

                {addresses.map((addr) => (
                  <label
                    key={addr._id}
                    className={`block border-2 rounded-2xl p-5 cursor-pointer transition ${
                      selectedAddress?._id === addr._id
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-200 hover:border-blue-400"
                    }`}
                  >
                    <div className="flex items-start gap-3">

                      <input
                        type="radio"
                        name="address"
                        checked={selectedAddress?._id === addr._id}
                        onChange={() => setSelectedAddress(addr)}
                        className="mt-1"
                      />

                      <div>
                        <h3 className="font-bold text-lg text-gray-800">
                          {addr.fullName}
                        </h3>

                        <p className="text-gray-600 mt-1">
                          {addr.addressLine}
                        </p>

                        <p className="text-gray-600">
                          {addr.city}, {addr.state} - {addr.pincode}
                        </p>

                        <p className="text-gray-600 mt-2">
                          📞 {addr.phone}
                        </p>
                      </div>

                    </div>
                  </label>
                ))}

              </div>

            </div>

          </div>

          {/* Right Side */}
          <div>

            <div className="bg-white rounded-3xl shadow-lg p-6 sticky top-24">

              <h2 className="text-2xl font-bold border-b pb-4">
                📦 Order Summary
              </h2>

              <div className="mt-5 space-y-4">

                {cart.items.map((item) => (
                  <div
                    key={item.productId._id}
                    className="flex justify-between text-gray-700"
                  >
                    <span>
                      {item.productId.title} × {item.quantity}
                    </span>

                    <span>
                      $
                      {(
                        item.productId.price * item.quantity
                      ).toFixed(2)}
                    </span>
                  </div>
                ))}

                <hr />

                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-green-600 font-semibold">
                    FREE
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Payment</span>
                  <span>Cash on Delivery</span>
                </div>

                <hr />

                <div className="flex justify-between text-2xl font-bold text-gray-900">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                <button
                  onClick={placeOrder}
                  className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-4 rounded-2xl text-lg font-semibold transition"
                >
                  ✅ Place Order
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}