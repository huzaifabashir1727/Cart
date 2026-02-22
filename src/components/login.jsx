import { useState } from "react";
import { signInWithEmailAndPassword,GoogleAuthProvider,signInWithPopup  } from "firebase/auth";
import { auth } from "../firebase/firestore"

function Login({setAuthCheck,setDisplaySignUp})
{
  const [showPassword, setShowPassword] = useState(false);
  const [ email,setEmail ] = useState("");
  const [ password,setPassword ] = useState("");

  function emailPasswordSignIn()
  {
    signInWithEmailAndPassword(auth,email,password)
    .then(() => setAuthCheck(true))
    .catch(() => alert("Wrong Email and Password"));
  }
  function googleSignIn()
  {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    signInWithPopup(auth,provider)
    .then(() => setAuthCheck(true))
    .catch(() => alert("Wrong Eamil and Password"));
  }

  return (
    <div className="min-h-screen bg-[#262624] flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        <div className="bg-[#2f2f2c] border border-[#61605C] rounded-md p-8 flex flex-col gap-6">

          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold uppercase tracking-widest text-white">Sign In</h1>
            <p className="text-sm text-[#a0a09c]">Welcome back to MyShop</p>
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
              <div className="flex justify-end">
                <a href="#" className="text-xs text-[#a0a09c] hover:text-white transition-colors duration-200 no-underline">
                  Forgot password?
                </a>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3">
            <button className="w-full py-3 bg-white text-[#262624] hover:bg-gray-200 transition-colors duration-200 text-sm font-bold uppercase tracking-widest rounded-sm cursor-pointer border-none"
              onClick={() => {emailPasswordSignIn()}}>
              Login
            </button>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-[#61605C]"></div>
              <span className="text-xs text-[#61605C] uppercase tracking-widest">or</span>
              <div className="flex-1 h-px bg-[#61605C]"></div>
            </div>

            <button className="w-full py-3 bg-transparent border border-[#61605C] text-white hover:border-white transition-colors duration-200 text-sm font-bold uppercase tracking-widest rounded-sm cursor-pointer flex items-center justify-center gap-3"
              onClick={() => {googleSignIn()}}>
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Login with Google
            </button>
          </div>

          {/* Sign up link */}
          <p className="text-center text-xs text-[#a0a09c]">
            Don't have an account?{" "}
            <a onClick={() => { setDisplaySignUp(true) }} href="#" className="text-white hover:underline font-semibold">
              Sign up
            </a>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;