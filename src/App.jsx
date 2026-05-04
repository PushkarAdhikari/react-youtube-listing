import { useState, useEffect } from 'react'
import './App.css'

import Card from "./components/Card";
import SkeletonCard from "./components/skeletonCard/SkeletonCard";

function App() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);

  const BASE_URL = "https://api.freeapi.app/api/v1/public/youtube/videos";

  async function fetchVideos() {
    try {
      setLoading(true);
      const res = await fetch(BASE_URL);
      const data = await res.json();
      console.log("Fetched videos:", data?.data);
      return data?.data?.data;
    } catch (error) {
      console.error("Error fetching videos:", error);
      return [];
    }
  };

  useEffect(() => {
    const getVideos = async () => {
      const data = await fetchVideos();
      setVideos(data);
      setLoading(false);
    };

    getVideos();
  }, []);

  return (
    <div className="grid">
      {
        loading
          ? Array.from({ length: 10 }).map((_, i) => <SkeletonCard key={i} />)
          : videos.map((videoWrapper) => (
            <Card key={videoWrapper.items.id} video={videoWrapper.items} />
          ))
      }
    </div>
  );
}

export default App
