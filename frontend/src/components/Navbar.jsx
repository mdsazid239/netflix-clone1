// function Navbar() {
//   return (
//     <div className="bg-black text-white flex justify-between items-center px-6 py-4 fixed w-full z-10">
//       <h1 className="text-red-600 text-2xl font-bold">
//         NETFLIX
//       </h1>
//       <div className="flex gap-6 text-sm md:text-base">
//         <p className="cursor-pointer hover:text-gray-300">Home</p>
//         <p className="cursor-pointer hover:text-gray-300">Movies</p>
//         <p className="cursor-pointer hover:text-gray-300">My List</p>
//         <p className="cursor-pointer hover:text-gray-300">Profile</p>
//       </div>

//     </div>
//   );
// }
// export default Navbar;



import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <div className="navbar">
      <h1 className="logo">NETFLIX</h1>

      <div className="nav-right">
        <select>
          <option>English</option>
          <option>Hindi</option>
        </select>

        <button className="signin-btn">Sign In</button>
      </div>
    </div>
  );
};

export default Navbar;