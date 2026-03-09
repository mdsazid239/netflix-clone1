function VideoPlayer({ url }) {

  return (

    <div className="p-6">

      <video width="100%" controls>
        <source src={url} type="video/mp4" />
      </video>

    </div>

  );

}

export default VideoPlayer;