
import { useState } from "react";

function ForgotPassword() {

  const [email, setEmail] = useState("");

  const handleForgotPassword = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/api/forgot-password/`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {

        alert(data.message);

      } else {

        alert(data.error);

      }

    } catch (error) {

      console.log(error);

      alert("Server Error");

    }

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f172a] to-[#1e293b] p-6">

      <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl w-full max-w-md text-white">

        <h2 className="text-3xl font-bold mb-6 text-center">

          🔑 Forgot Password

        </h2>

        <form
          onSubmit={handleForgotPassword}
          className="space-y-6"
        >

          <input
            type="email"

            placeholder="Enter your email"

            value={email}

            onChange={(e) =>
              setEmail(e.target.value)
            }

            required

            className="w-full p-4 rounded-2xl bg-[#1e293b] border border-gray-600 outline-none"
          />

          <button
            type="submit"

            className="w-full bg-blue-500 hover:bg-blue-600 transition-all duration-300 p-4 rounded-2xl font-bold"
          >

            Send Reset Link

          </button>

        </form>

      </div>

    </div>

  );

}

export default ForgotPassword;