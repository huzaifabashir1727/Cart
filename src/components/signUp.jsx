import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firestore";

function Signup({ setDisplaySignUp,setAuthCheck })
{
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  function handleSignup()
  {
    if(!email.includes("@gmail.com"))
    {
      alert("Enter valid email and password");
    }
    else
    {
      createUserWithEmailAndPassword(auth,email,password)
      .then(() => { setAuthCheck(true);setDisplaySignUp(false) })
    }
  }

  return (
    <div className="min-h-screen bg-[#262624] flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        <div className="bg-[#2f2f2c] border border-[#61605C] rounded-md p-8 flex flex-col gap-6">

          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold uppercase tracking-widest text-white">Sign Up</h1>
            <p className="text-sm text-[#a0a09c]">Create your MyShop account</p>
          </div>

          <div className="flex flex-col gap-4">

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-widest text-[#a0a09c]">Email</label>
              <input
                value={email}
                onChange={e => setEmail(e.target.value)}
                type="email"
                placeholder="you@example.com"
                className="bg-[#1e1e1c] border border-[#61605C] text-white placeholder-[#61605C] rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors duration-200"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-widest text-[#a0a09c]">Password</label>
              <div className="relative">
                <input
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full bg-[#1e1e1c] border border-[#61605C] text-white placeholder-[#61605C] rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors duration-200 pr-16"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#a0a09c] hover:text-white transition-colors duration-200 bg-transparent border-none cursor-pointer uppercase tracking-wider"
                >
                  {showPassword ? "hide" : "show"}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-widest text-[#a0a09c]">Confirm Password</label>
              <div className="relative">
                <input
                  value={confirm}
                  onChange={e => setConfirm(e.target.value)}
                  type={showConfirm ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full bg-[#1e1e1c] border border-[#61605C] text-white placeholder-[#61605C] rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors duration-200 pr-16"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#a0a09c] hover:text-white transition-colors duration-200 bg-transparent border-none cursor-pointer uppercase tracking-wider"
                >
                  {showConfirm ? "hide" : "show"}
                </button>
              </div>
            </div>

          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={handleSignup}
              className="w-full py-3 bg-white text-[#262624] hover:bg-gray-200 transition-colors duration-200 text-sm font-bold uppercase tracking-widest rounded-sm cursor-pointer border-none"
            >
              Create Account
            </button>
          </div>

          <p className="text-center text-xs text-[#a0a09c]">
            Already have an account?{" "}
            <a href="/login" className="text-white hover:underline font-semibold">
              Sign in
            </a>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Signup;