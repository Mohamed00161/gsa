// ✅ SignIn.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignIn = (e) => {
    e.preventDefault();
    console.log(e)

    fetch("http://localhost:3000/users")
      .then((res) => res.json())
      .then((users) => {
        const user = users.find(
          (u) => u.email === email && u.password === password
        );

        if (user) {
          // ✅ Save user info in localStorage
          localStorage.setItem("user", JSON.stringify(user));

          // ✅ Check role and redirect
          if (user.role === "admin") {
            toast.success("Welcome Admin!");
            navigate("/admin");
          } else {
            toast.success("Signed in successfully!");
            navigate("/products"); // or homepage for users
          }
        } else {
          toast.error("Invalid email or password");
        }
      })
      .catch(() => toast.error("Failed to sign in"));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSignIn}
        className="bg-white p-8 rounded-lg shadow-md w-80"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-green-700">
          Sign In
        </h2>
        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 mb-3 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-4 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          Sign In
        </button>
      </form>
    </div>
  );
}

export default SignIn;
