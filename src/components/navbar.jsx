import { useSelector } from "react-redux"
import { Link,useLocation  } from "react-router-dom";

function Navbar()
{
  const cart = useSelector(state => state.cart);
  const location = useLocation();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-[#1e1e1c] border-b border-[#61605C] px-6 sm:px-10 py-4 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-6">
        <Link to="/" className={`${location.pathname === "/" ? "bg-white text-black rounded" : "text-[#a0a09c]"} p-1 text-sm hover:text-white text-sm uppercase tracking-wider font-medium transition-colors duration-200 no-underline`}>
          Products
        </Link>
        <Link to="/cart" className={`${location.pathname === "/cart" ? "bg-white text-black rounded" : "text-[#a0a09c]"} flex p-1 text-sm hover:text-white text-sm uppercase tracking-wider font-medium transition-colors duration-200 no-underline`}>
          Cart
          {totalItems > 0 && (
            <span className="bg-[#262624] ml-1 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </Link>
      </div>
    </nav>
  )
}

export default Navbar;