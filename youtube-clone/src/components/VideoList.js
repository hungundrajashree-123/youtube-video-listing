import { useEffect, useState } from "react";
import VideoCard from "./VideoCard";

const API_URL =
  "https://api.freeapi.app/api/v1/public/youtube/videos";

function VideoList() {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setVideos(data.data.data || []);
      })
      .catch((error) => console.log(error));
  }, []);

  return (
    <div className="video-grid">
      {videos.map((video) => (
        <VideoCard key={video.etag} video={video} />
      ))}
    </div>
  );
}

export default VideoList;