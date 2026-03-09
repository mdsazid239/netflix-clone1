// import axios from "axios";
// import { useEffect, useState } from "react";
// import Navbar from "../components/Navbar";
// import HeroBanner from "../components/HeroBanner";
// import MovieRow from "../components/MovieRow";
// import { getMovies } from "../services/api";
// function Home() {
//   const [movies, setMovies] = useState([]);
//   useEffect(() => {
//     getMovies()
//       .then((res) => {
//         console.log(res.data);   // check API response
//         setMovies(res.data);
//       })
//       .catch((err) => {
//         console.error("API Error:", err);
//       });
//   }, []);

//   return (
//      <div>
//       <Navbar />
//       <h1>Home Page</h1>
//     </div>
//   );
// }

// export default Home;


import React from "react";
import Navbar from "../components/Navbar";
import HeroBanner from "../components/HeroBanner";

const Home = () => {
  return (
    <div>
      <Navbar />
      <HeroBanner />
    </div>
  );
};

export default Home;