import React from 'react'
import logo from "./assets/logo.jpeg";
function Navbar() {
  return (
<>
<div className="bg-red-800 flex items-center text-amber-50 px-8 py-4 h-16 justify-around text-xl  ">
<img src={logo} alt="logo"   className="h-18 w-auto"/>
<p>Home</p>
<p>Catagories</p>
<p>Recipes</p>
<p>About</p>
<p>Contact</p>
</div>

</>
  );
}

export default Navbar