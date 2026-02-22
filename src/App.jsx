import Navbar from "./components/navbar"
import Home from "./components/Home"
import Cart from "./components/cart"
import Checkout from "./components/checkout"
import Login from "./components/login"
import Signup from "./components/signUp"
import { Route,Routes,BrowserRouter } from "react-router-dom";
import { useState } from "react" 

function App()
{
  const [ authCheck,setAuthCheck ] = useState(false);
  const [ displaySignUp,setDisplaySignUp ] = useState(false);

  return (
    <>
      {!authCheck && displaySignUp && ( <Signup setDisplaySignUp={setDisplaySignUp} setAuthCheck={setAuthCheck} /> )}
      {!authCheck && (<Login setAuthCheck={setAuthCheck} setDisplaySignUp={setDisplaySignUp} />)}
      {authCheck && (
        <BrowserRouter>
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </BrowserRouter>
      )}
    </>
  )
}

export default App