import { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import AppContext from "../context/AppContext";

const Login = () => {
  const [state, setState] = useState("Admin"); // Admin / User
  const [isSignup, setIsSignup] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { backendUrl, setToken } = useContext(AppContext);
  const navigate = useNavigate();

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      let url = "";

      if (isSignup) {
        // 🔥 SIGNUP APIs
        url =
          state === "Admin"
            ? `${backendUrl}/member/admin-signup`
            : `${backendUrl}/member/signup`;

        const { data } = await axios.post(url, {
          name,
          email,
          password,
        });
        console.log("LOGIN RESPONSE:", data);
        if (data.success) {
          toast.success("Account created successfully");
          setIsSignup(false);
        } else {
          toast.error(data.message);
        }
      } else {
        // 🔥 LOGIN APIs
        url =
          state === "Admin"
            ? `${backendUrl}/member/admin-login`
            : `${backendUrl}/member/login`;

        const { data } = await axios.post(url, {
          email,
          password,
        });
        console.log("LOGIN RESPONSE:", data);
        if (data.success) {
          localStorage.setItem("token", data.token);

          localStorage.setItem("role", data.role);
          const decoded = JSON.parse(atob(data.token.split(".")[1]));

          localStorage.setItem("userId", decoded.id);
          setToken(data.token);
          navigate("/");
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="min-h-screen flex items-center justify-center bg-gray-100"
    >
      <div className="flex flex-col gap-4 p-8 w-full max-w-md bg-white rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-center text-blue-600">
          {state} {isSignup ? "Signup" : "Login"}
        </h2>

        {/* Name (Signup only) */}
        {isSignup && (
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-2 rounded"
            required
          />
        )}

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 rounded"
          required
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 rounded"
          required
        />

        <button className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
          {isSignup ? "Signup" : "Login"}
        </button>

        {/* Toggle Login/Signup */}
        <p className="text-sm text-center">
          {isSignup ? "Already have an account?" : "Don't have an account?"}
          <span
            onClick={() => setIsSignup(!isSignup)}
            className="text-blue-500 cursor-pointer ml-1"
          >
            {isSignup ? "Login" : "Signup"}
          </span>
        </p>

        {/* Switch Admin/User */}
        <p className="text-sm text-center">
          {state === "Admin" ? "User?" : "Admin?"}
          <span
            onClick={() => setState(state === "Admin" ? "User" : "Admin")}
            className="text-blue-500 cursor-pointer ml-1"
          >
            Switch
          </span>
        </p>
      </div>
    </form>
  );
};

export default Login;
