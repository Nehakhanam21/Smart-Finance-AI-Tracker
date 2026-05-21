
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setToken }) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {

    e.preventDefault();

    fetch("http://127.0.0.1:8000/api/login/", {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        username,
        password,
      }),

    })

      .then((res) => res.json())

      .then((data) => {

        if (data.access) {

          localStorage.setItem(
            "token",
            data.access
          );

          localStorage.setItem(
            "username",
            username
          );

          setToken(data.access);

        } else {

          alert(
            "Invalid username or password"
          );

        }

      });

  };

  return (

    <div className="min-h-screen bg-gradient-to-r from-[#6a5af9] to-[#d66efd]">

      {/* NAVBAR */}

      <nav className="flex justify-between items-center px-10 py-6 text-white">

        <h1 className="text-3xl font-bold">
          💰 Finance AI
        </h1>

        <div className="flex gap-8 text-lg">

          <a
            href="/"
            className="hover:text-pink-300 transition"
          >
            Home
          </a>

          <a
            href="/about"
            className="hover:text-pink-300 transition"
          >
            About
          </a>

          <a
            href="/register"
            className="hover:text-pink-300 transition"
          >
            Register
          </a>

          <a
            href="/"
            className="hover:text-pink-300 transition"
          >
            Login
          </a>

        </div>

      </nav>

      {/* MAIN SECTION */}

      <div className="flex items-center justify-center px-6">

        <div className="w-full max-w-6xl h-[650px] bg-[#17175d] rounded-3xl shadow-2xl overflow-hidden flex">

          {/* LEFT SIDE */}

          <div className="w-full md:w-[35%] bg-[#1d1d6d] p-10 flex flex-col justify-center">

            <h2 className="text-white text-4xl font-bold mb-10">
              Welcome Back
            </h2>

            {/* LOGIN FORM */}

            <form
              onSubmit={handleLogin}
              className="space-y-6"
            >

              {/* USERNAME */}

              <input
                type="text"
                placeholder="Username"
                className="w-full px-5 py-4 rounded-full bg-transparent border border-gray-300 text-white placeholder-gray-300 outline-none focus:border-pink-400"
                value={username}
                onChange={(e) =>
                  setUsername(
                    e.target.value
                  )
                }
              />

              {/* PASSWORD */}

              <input
                type="password"
                placeholder="Password"
                className="w-full px-5 py-4 rounded-full bg-transparent border border-gray-300 text-white placeholder-gray-300 outline-none focus:border-pink-400"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
              />

              {/* REMEMBER */}

              <div className="flex items-center text-white text-sm">

                <input
                  type="checkbox"
                  className="mr-2"
                />

                Remember me

              </div>

              {/* LOGIN BUTTON */}

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold text-lg shadow-lg hover:scale-105 transition duration-300"
              >
                Log In
              </button>

              {/* FORGOT PASSWORD */}

              <div className="text-center">

                <button
                  type="button"

                  onClick={() =>
                    navigate(
                      "/forgot-password"
                    )
                  }

                  className="text-blue-400 hover:text-blue-500 font-semibold transition-all duration-300"
                >

                  Forgot Password?

                </button>

              </div>

              {/* REGISTER */}

              <p className="text-center text-gray-300">

                Don't have an account?{" "}

                <a
                  href="/register"
                  className="text-pink-400 hover:underline"
                >
                  Register
                </a>

              </p>

            </form>

          </div>

          {/* RIGHT SIDE */}

          <div className="hidden md:flex flex-1 relative items-center justify-center overflow-hidden">

            {/* BACKGROUND */}

            <div className="absolute inset-0 bg-gradient-to-br from-[#1f1fff] via-[#5f27cd] to-[#ff00cc] opacity-90"></div>

            {/* GLOW EFFECTS */}

            <div className="absolute w-[500px] h-[500px] bg-pink-500 rounded-full blur-[120px] opacity-30 top-[-100px] right-[-100px]"></div>

            <div className="absolute w-[400px] h-[400px] bg-cyan-400 rounded-full blur-[120px] opacity-30 bottom-[-100px] left-[50px]"></div>

            {/* TEXT */}

            <div className="relative z-10 text-center px-10">

              <h1 className="text-white text-7xl font-extrabold leading-tight">

                Smart <br /> Finance Tracker

              </h1>

              <p className="text-gray-200 mt-6 text-lg">

                Track expenses, income, analytics & AI insights

              </p>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Login;