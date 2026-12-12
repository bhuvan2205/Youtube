const VideoPlayer = ({ videoId, title }) => (
  <div className="aspect-video w-full overflow-hidden rounded-xl bg-black shadow-sm">
    <iframe
      className="size-full"
      src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
      title={title || "YouTube video player"}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  </div>
);

export default VideoPlayer;
