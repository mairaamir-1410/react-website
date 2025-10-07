import restaurant from "./assets/restaurant.avif";

function Header() {
  return (
    <div>
      <img className ="object-cover w-full" src={restaurant} alt="restaurant" />
      
      <button className="border-1  ml-116 border-gray-600 mx-auto bg-red-700 text-white px-8 py-3 rounded-2xl hover:bg-white hover:text-gray-700 pb-3">Order Now</button>
    </div>
  );
}

export default Header;
