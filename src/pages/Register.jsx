import { useState } from "react";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async (e) => {
  e.preventDefault();

  if (!name || !email || !password || !confirmPassword) {
    alert("Please fill all fields");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  try {
    const response = await fetch(
      "http://127.0.0.1:5000/api/auth/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      }
    );

    const data = await response.json();

    alert(data.message);

    console.log(data);
  } catch (error) {
    console.error(error);
    alert("Backend not running on port 5000");
  }
};

  return (
    <div className="min-h-screen bg-[#050914] text-white flex justify-center px-3 pt-16">

      {/* REGISTER CARD */}
      <div className="w-full max-w-xs bg-[#0b1220] border border-gray-800 rounded-md p-4">

        {/* TITLE */}
        <h1 className="text-lg font-semibold text-center mb-4">
          📝 Register
        </h1>

        <form onSubmit={handleRegister} className="space-y-3">

          {/* NAME */}
          <div>
            <label className="text-[10px] text-gray-400">Full Name</label>
            <input
              type="text"
              placeholder="Enter name"
              className="w-full mt-1 px-2 py-1.5 rounded-md bg-[#050914] border border-gray-800 text-xs outline-none"
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="text-[10px] text-gray-400">Email</label>
            <input
              type="email"
              placeholder="Enter email"
              className="w-full mt-1 px-2 py-1.5 rounded-md bg-[#050914] border border-gray-800 text-xs outline-none"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-[10px] text-gray-400">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              className="w-full mt-1 px-2 py-1.5 rounded-md bg-[#050914] border border-gray-800 text-xs outline-none"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* CONFIRM PASSWORD */}
          <div>
            <label className="text-[10px] text-gray-400">Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm password"
              className="w-full mt-1 px-2 py-1.5 rounded-md bg-[#050914] border border-gray-800 text-xs outline-none"
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-gray-800 hover:bg-gray-700 py-1.5 rounded-md text-xs mt-2"
          >
            Create Account
          </button>

        </form>
      </div>
    </div>
  );
}

export default Register;