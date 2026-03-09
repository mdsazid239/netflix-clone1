// function HeroBanner({ movie }) {

//   if (!movie) return null;

//   return (

//     <div
//       className="h-[450px] bg-cover bg-center flex items-end text-white p-10"
//       style={{ backgroundImage: `url(${movie.poster})` }}
//     >

//       <div className="max-w-lg">

//         <h1 className="text-4xl font-bold mb-3">
//           {movie.title}
//         </h1>

//         <p className="text-sm mb-4">
//           {movie.description}
//         </p>

//         <button className="bg-red-600 px-6 py-2 rounded">
//           Play
//         </button>

//       </div>

//     </div>

//   );
// }

// export default HeroBanner;


import React from "react";
import "./HeroBanner.css";

const HeroBanner = () => {
  return (
    <div className="hero">

      <div className="hero-overlay">

        <h1>Unlimited movies, shows, and more</h1>

        <h3>Starts at ₹149. Cancel at any time.</h3>

        <p>
          Ready to watch? Enter your email to create or restart your membership.
        </p>

        <div className="hero-input">
          <input type="email" placeholder="Email address" />
          <button>Get Started</button>
        </div>

      </div>

    </div>
  );
};

export default HeroBanner;