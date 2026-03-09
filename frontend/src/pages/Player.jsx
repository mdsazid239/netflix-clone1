import VideoPlayer from "../components/VideoPlayer";

function Player({ movie }) {

  if (!movie) return null;

  return (

    <div className="bg-black min-h-screen text-white p-6">

      <h1 className="text-2xl mb-4">
        {movie.title}
      </h1>

      <VideoPlayer url={movie.video} />

    </div>

  );

}

export default Player;