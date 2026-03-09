function MovieRow({ title, movies }) {

  return (

    <div className="px-6 py-6">

      <h2 className="text-xl font-bold mb-4 text-white">
        {title}
      </h2>

      <div className="flex gap-4 overflow-x-auto">

        {movies.map((movie) => (

          <img
            key={movie.id}
            src={movie.poster}
            alt={movie.title}
            className="w-40 rounded hover:scale-110 transition duration-300 cursor-pointer"
          />

        ))}

      </div>

    </div>

  );
}

export default MovieRow;