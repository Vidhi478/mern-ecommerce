import { useState } from "react";
import { useNavigate } from "react-router";
import api from "../api/axios";

export default function Signup() {
  const [form,setForm]=useState({
    name:"",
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
      const response=await api.post("/auth/signup",form);
      setMsg(response.data.message);
         setTimeout(()=>{
        navigate("/login");
      },1000);
    } catch(err){
      setMsg(err.response?.data?.message || "An error occurred" );
    }
  }

  return (<div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
  <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">

    {/* Icon */}
    <div className="flex justify-center mb-5">
      <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center text-4xl">
        👤
      </div>
    </div>

    {/* Heading */}
    <h2 className="text-3xl font-bold text-center text-gray-800">
      Create Account
    </h2>

    <p className="text-center text-gray-500 mt-2 mb-6">
      Join us and start shopping today!
    </p>

    {/* Message */}
    {msg && (
      <div className="mb-5 bg-blue-100 text-blue-700 border border-blue-300 rounded-xl p-3 text-center font-medium">
        {msg}
      </div>
    )}

    {/* Form */}
    <form onSubmit={handleSubmit} className="space-y-5">

      {/* Name */}
      <div>
        <label className="block text-gray-700 font-medium mb-2">
          Full Name
        </label>

        <input
          name="name"
          type="text"
          placeholder="Enter your full name"
          value={form.name}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
          required
        />
      </div>

      {/* Email */}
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

      {/* Password */}
      <div>
        <label className="block text-gray-700 font-medium mb-2">
          Password
        </label>

        <input
          name="password"
          type="password"
          placeholder="Create a password"
          value={form.password}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
          required
        />
      </div>

      {/* Button */}
      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-lg font-semibold transition"
      >
        Create Account
      </button>

    </form>
  </div>
</div>
  );
}
