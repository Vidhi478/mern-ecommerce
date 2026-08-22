import { useParams } from "react-router";

export default function OrderSuccess() {
  const { id } = useParams();

  const goHome = () => {
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="bg-white shadow-xl rounded-3xl p-10 max-w-2xl w-full text-center">

        {/* Success Icon */}
        <div className="w-24 h-24 mx-auto rounded-full bg-green-100 flex items-center justify-center text-5xl">
          ✅
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-bold text-green-600 mt-6">
          Order Placed Successfully!
        </h1>

        <p className="text-gray-600 mt-4 text-lg">
          Thank you for shopping with us.
          <br />
          Your order has been placed successfully.
        </p>

        {/* Order ID */}
        <div className="mt-8 bg-slate-100 rounded-2xl p-5">
          <p className="text-gray-500 text-sm">Order ID</p>

          <p className="text-lg font-bold text-gray-800 break-all mt-2">
            {id}
          </p>
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">

          <div className="bg-gray-100 rounded-xl p-4">
            🚚
            <p className="mt-2 font-medium">
              Fast Delivery
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-4">
            📦
            <p className="mt-2 font-medium">
              Order Confirmed
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-4">
            💳
            <p className="mt-2 font-medium">
              Cash on Delivery
            </p>
          </div>

        </div>

        {/* Button */}
        <button
          onClick={goHome}
          className="mt-10 bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl text-lg font-semibold transition"
        >
          🛍 Continue Shopping
        </button>

      </div>
    </div>
  );
}