import React from "react";

import img1 from "./assets/img-1.avif";
import img2 from "./assets/img-2.avif";
import img3 from "./assets/img-3.avif";
import img4 from "./assets/img-4.avif";
import img5 from "./assets/img-5.avif";

import Navbar from "./Navbar";
import Header from "./Header";
import Cards from "./Cards";
import "./App.css";
import Footer from "./Footer";

function App() {
  return (
    <>
      <Navbar />
      <Header />
      <Cards
        heading="Where Every Meal is a Masterpiece"
        img={img1}
        paragraph="Crafted with passion and presented with style to delight your senses."
      />
      <Cards
        heading="Flavors that Tell a Story"
        img={img2}
        paragraph="Each dish is a journey through rich traditions and bold innovation, bringing history and taste together on your plate."
      />
      <Cards
        heading="Sizzling Flavors in Every Bite"
        img={img3}
        paragraph="Experience the thrill of perfectly grilled, spice-kissed creations that ignite your taste buds from the first bite."
      />
      <Cards
        heading="Warm Delights, Perfectly Served"
        img={img4}
        paragraph="From the kitchen to your table, enjoy heartwarming meals served with care, comfort, and attention to detail."
      />
      <Cards
        heading="Satisfy Your Cravings in a Snap"
        img={img5}
        paragraph="Quick, delicious, and always satisfying — our meals are crafted to conquer hunger without compromising on flavor."
      />
      <Footer />
    </>
  );
}

export default App;
