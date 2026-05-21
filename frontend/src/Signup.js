import { useState } from "react";

function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    fetch("http://127.0.0.1:8000/api/register/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        email,
        password,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.message) {
          alert("Signup successful!");
          window.location.href = "/";
        } else {
          alert(data.error || "Signup failed");
        }
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-600 to-fuchsia-500 p-6">

      {/* MAIN CARD */}
      <div className="bg-white w-full max-w-3xl rounded-[40px] shadow-2xl p-12">

        {/* TITLE */}
        <h1 className="text-5xl font-bold text-center mb-14">
          Sign Up
        </h1>

        {/* FORM */}
        <form
          onSubmit={handleSignup}
          className="flex flex-col gap-8"
        >

          {/* USERNAME */}
          <div className="flex items-center bg-gray-100 rounded-full px-6 py-4 shadow-lg">

            <div className="w-14 h-14 rounded-full bg-purple-600 flex items-center justify-center text-white text-2xl mr-5">
              👤
            </div>

            <input
              type="text"
              placeholder="Name"
              className="bg-transparent outline-none text-xl w-full text-gray-700"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          {/* EMAIL */}
          <div className="flex items-center bg-gray-100 rounded-full px-6 py-4 shadow-lg">

            <div className="w-14 h-14 rounded-xl bg-purple-600 flex items-center justify-center text-white text-2xl mr-5">
              ✉️
            </div>

            <input
              type="email"
              placeholder="E-mail"
              className="bg-transparent outline-none text-xl w-full text-gray-700"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* PASSWORD */}
          <div className="flex items-center bg-gray-100 rounded-full px-6 py-4 shadow-lg">

            <div className="w-14 h-14 rounded-xl bg-purple-600 flex items-center justify-center text-white text-2xl mr-5">
              🔒
            </div>

            <input
              type="password"
              placeholder="Password"
              className="bg-transparent outline-none text-xl w-full text-gray-700"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* TERMS */}
          <div className="flex items-center justify-center text-gray-600">
            <input type="checkbox" className="mr-3 w-5 h-5" />

            <p>
              I read and agree to{" "}
              <span className="text-purple-600 font-semibold">
                Terms & Conditions
              </span>
            </p>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="mx-auto mt-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xl font-bold px-16 py-4 rounded-full shadow-xl hover:scale-105 transition duration-300"
          >
            CREATE ACCOUNT
          </button>

          {/* LOGIN LINK */}
          <p className="text-center text-gray-500 text-lg mt-4">
            Already have an account?{" "}

            <a
              href="/"
              className="text-purple-600 font-semibold hover:underline"
            >
              Sign in
            </a>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Signup;