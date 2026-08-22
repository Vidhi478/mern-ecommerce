import { useState } from "react";
import { useNavigate } from "react-router";
import api from "../api/axios";

export default function Login() {
  const [form,setForm]=useState({
    email:"",
    password:""
  })
  const [msg,setMsg]=useState("");
  const navigate=useNavigate();

  const handleChange=(e)=>{
    setForm({
      ...form,
      [e.target.name]:e.target.value
    });
  }
  
  const handleSubmit=async(e)=>{
    e.preventDefault();

    try{
       const res = await api.post("/auth/login",form);
      console.log(res,"data");
      //Save Token to localStorage
      localStorage.setItem("token",res.data.token);
      localStorage.setItem("userId",res.data.user.id);
      localStorage.setItem("userEmail",res.data.user.email);

      
      setMsg("Login Successful");
      //Redirect to Home Page after 1 second
      setTimeout(()=>{
        navigate("/");
      },1000);
    } catch(err){
      setMsg(err.response?.data?.message || "An error occurred" );
    }
  }

  return(
  <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
  <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">

    {/* Icon */}
    <div className="flex justify-center mb-5">
      <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center text-4xl">
        👤
      </div>
    </div>

    {/* Heading */}
    <h2 className="text-3xl font-bold text-center text-gray-800">
      Welcome Back
    </h2>

    <p className="text-center text-gray-500 mt-2 mb-6">
      Login to continue shopping
    </p>

    {/* Error Message */}
    {msg && (
      <div className="mb-5 bg-red-100 text-red-600 border border-red-300 rounded-xl p-3 text-center font-medium">
        {msg}
      </div>
    )}

    {/* Form */}
    <form onSubmit={handleSubmit} className="space-y-5">

      <div>
        <label className="block text-gray-700 font-medium mb-2">
          Email Address
        </label>

        <input
          name="email"
          type="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
          required
        />
      </div>

      <div>
        <label className="block text-gray-700 font-medium mb-2">
          Password
        </label>

        <input
          name="password"
          type="password"
          placeholder="Enter your password"
          value={form.password}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-lg font-semibold transition"
      >
        Login
      </button>

    </form>

    {/* Footer */}
    <p className="text-center text-gray-500 mt-6">
      Don't have an account?
      <span
        onClick={() => navigate("/signup")}
        className="text-blue-600 font-semibold cursor-pointer hover:underline ml-1"
      >
        Sign Up
      </span>
    </p>

  </div>
</div>
  );
}