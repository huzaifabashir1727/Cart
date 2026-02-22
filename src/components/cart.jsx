import { useSelector, useDispatch } from "react-redux"
import { emptyCart, deleteItem } from "../Redux/cartRedux"

function Cart() {
  const cart = useSelector(state => state.cart);
  const dispatch = useDispatch();

  function removeFromLocalStorage(id) {
    let data = JSON.parse(localStorage.getItem("cart"));
    let deletedItem = data.find(item => item.id === id);
    if (deletedItem.quantity > 1) {
      deletedItem.quantity -= 1;
    } else {
      data = data.filter(item => item.id !== id);
    }
    localStorage.setItem("cart", JSON.stringify(data));
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#262624] text-white px-4 sm:px-10 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold uppercase tracking-widest text-white">
          Cart
        </h1>
        {cart.length > 0 && (
          <button
            className="py-2 px-5 border border-[#61605C] text-[#a0a09c] hover:border-white hover:text-white transition-colors duration-200 text-xs font-bold uppercase tracking-widest rounded-sm cursor-pointer bg-transparent"
            onClick={() => dispatch(emptyCart())}
          >
            Clear All
          </button>
        )}
      </div>

      {/* Empty state */}
      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-40 gap-4 opacity-30">
          <span className="text-6xl">🛒</span>
          <p className="text-sm uppercase tracking-widest">Your cart is empty</p>
        </div>
      ) : (
        <>
          <ul className="flex flex-col gap-3 list-none p-0 m-0">
            {cart.map((item) => (
              <li
                key={item.id}
                className="bg-[#2f2f2c] border border-[#61605C] rounded-md px-5 py-4 flex justify-between items-center flex-wrap gap-4 hover:border-white transition-colors duration-200"
              >
                <div className="flex flex-col gap-1">
                  <h2 className="text-sm font-semibold text-white">{item.name}</h2>
                  <p className="text-lg font-bold text-white">{item.price}rs</p>
                </div>

                <div className="flex items-center gap-5">
                  <span className="text-[#a0a09c] text-sm font-medium">Qty: {item.quantity}</span>
                  <button
                    className="py-2 px-4 border border-[#61605C] text-[#a0a09c] hover:border-white hover:text-white transition-colors duration-200 text-xs font-bold uppercase tracking-widest rounded-sm cursor-pointer bg-transparent"
                    onClick={() => {
                      dispatch(deleteItem(item.id));
                      removeFromLocalStorage(item.id);
                    }}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {/* Total */}
          <div className="flex justify-between items-center mt-10 pt-6 border-t border-[#61605C]">
            <span className="text-sm uppercase tracking-widest text-[#a0a09c]">Total</span>
            <span className="text-3xl font-bold text-white">{total.toFixed(2)}rs</span>
          </div>

          <button className="mt-6 w-full py-3 bg-white text-[#262624] hover:bg-gray-200 transition-colors duration-200 text-sm font-bold uppercase tracking-widest rounded-sm cursor-pointer border-none">
            Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;