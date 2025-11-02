import React, { useState, useContext } from "react";
import { AuthContext } from "../context/authContext";
import { useNavigate } from "react-router";
import axios from "axios";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [inputs, setInputs] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setInputs((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await login(inputs);
      navigate("/");
    } catch (error) {
      setError(error);
      console.log(error);
    }
  };

  //   console.log(inputs);

  return (
    <div className="flex flex-col gap-2 w-80">
      <input
        required
        name="email"
        type="email"
        placeholder="Email"
        className="p-2 border border-gray-400 rounded-md focus:outline-none focus:border-orange-400"
        value={inputs.email}
        onChange={handleChange}
      />
      <input
        required
        type="password"
        name="password"
        placeholder="Password"
        className="p-2 border border-gray-400 rounded-md focus:outline-none focus:border-orange-400"
        value={inputs.password}
        onChange={handleChange}
      />
      <button
        onClick={handleLogin}
        className="p-2 cursor-pointer bg-orange-400 rounded-md text-white hover:bg-orange-600 transition duration-300 ease-in-out"
      >
        Sign in
      </button>
      {error && <p className="text-red-500">{error.response.data.error}</p>}
    </div>
  );
};

const Register = () => {
  const [inputs, setInputs] = useState({
    username: "",
    email: "",
    password: "",
  });

  //   console.log(inputs);

  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setInputs((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/api/auth/register", inputs);
      navigate(0);
    } catch (error) {
      setError(error);
      console.log(error);
    }
  };

  return (
    <div className="flex flex-col gap-2 w-80">
      <input
        required
        type="text"
        name="username"
        placeholder="Username"
        className="p-2 border border-gray-400 rounded-md focus:outline-none focus:border-orange-400"
        value={inputs.username}
        onChange={handleChange}
      />
      <input
        required
        type="email"
        name="email"
        placeholder="Email"
        className="p-2 border border-gray-400 rounded-md focus:outline-none focus:border-orange-400"
        value={inputs.email}
        onChange={handleChange}
      />
      <input
        required
        type="password"
        name="password"
        placeholder="Password"
        className="p-2 border border-gray-400 rounded-md focus:outline-none focus:border-orange-400"
        value={inputs.password}
        onChange={handleChange}
      />
      <button
        onClick={handleRegister}
        className="p-2 cursor-pointer bg-orange-400 rounded-md text-white hover:bg-orange-600 transition duration-300 ease-in-out"
      >
        Sign up
      </button>
      {error && <p className="text-red-500">{error.response.data.error}</p>}
    </div>
  );
};

const Auth = () => {
  const [selectedTab, setSelectedTab] = useState("signin");

  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-128px)] relative">
      <img
        src="/movie-poster-background.jpg"
        alt=""
        className="w-full h-full object-cover absolute top-0 left-0 opacity-10 "
        draggable={false}
        onContextMenu={(e) => e.preventDefault()}
      />
      <div className="flex flex-col items-center gap-4 z-10">
        <h1 className="text-3xl font-bold mb-3">Welcome to CineBrowse</h1>

        <div className="flex gap-4">
          <button
            className={`hover:text-orange-400 cursor-pointer border-b w-20 pb-2 ${
              selectedTab === "signin"
                ? "border-b-orange-400 text-orange-400"
                : ""
            }`}
            onClick={() => setSelectedTab("signin")}
          >
            Sign in
          </button>
          <button
            className={`hover:text-orange-400 cursor-pointer border-b w-20 pb-2 ${
              selectedTab === "signup"
                ? "border-b-orange-400 text-orange-400"
                : ""
            }`}
            onClick={() => setSelectedTab("signup")}
          >
            Sign up
          </button>
        </div>

        {selectedTab === "signin" ? <Login /> : <Register />}
      </div>
    </div>
  );
};

export default Auth;
