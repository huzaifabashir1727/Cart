import data from "../../data.json"
import { useDispatch } from "react-redux"
import { addItem } from "../Redux/cartRedux"
import { nanoid } from "@reduxjs/toolkit";

function Home() {
  const dispatch = useDispatch();

  function addToLocalStorage(newItem) {
    let data = JSON.parse(localStorage.getItem("cart")) || [];
    let addedItem = data.find(item => item.name === newItem.name);
    if (addedItem) {
      addedItem.quantity += 1;
    } else {
      data.push(newItem);
    }
    localStorage.setItem("cart", JSON.stringify(data));
  }

  return (
    <div className="min-h-screen bg-[#262624] text-white px-4 sm:px-10 py-10">
      <h1 className="text-2xl sm:text-3xl font-bold uppercase tracking-widest text-white mb-8">
        Products
      </h1>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 list-none p-0 m-0">
        {data.map((item, index) => (
          <li
            key={index}
            className="bg-[#2f2f2c] border border-[#61605C] rounded-md p-5 flex flex-col gap-5 hover:border-white transition-colors duration-200"
          >
            <div className="flex flex-col gap-1 flex-1">
              <h2 className="text-base font-semibold text-white">
                {item.name}
              </h2>
              <p className="text-2xl font-bold text-white">{item.price}rs</p>
            </div>

            <button
              className="w-full py-2.5 bg-white text-[#262624] hover:bg-gray-200 transition-colors duration-200 text-sm font-bold uppercase tracking-widest rounded-sm cursor-pointer border-none"
              onClick={() => {
                const newItem = { id: nanoid(), name: item.name, price: item.price, quantity: 1 };
                dispatch(addItem(newItem));
                addToLocalStorage(newItem);
              }}
            >
              Add to Cart
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;