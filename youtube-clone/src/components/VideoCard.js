function VideoCard({ video }) {

  const item = video.items;

  if (!item?.snippet) {
    return null;
  }

  return (
    <div className="video-card">
      <img
        src={item.snippet.thumbnails.medium.url}
        alt="thumbnail"
      />

      <h3>{item.snippet.title}</h3>

      <p>{item.snippet.channelTitle}</p>
    </div>
  );
}

export default VideoCard;

