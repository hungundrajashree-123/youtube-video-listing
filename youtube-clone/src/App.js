import "./App.css";
import VideoList from "./components/VideoList";
function App() {
  return (
    <div>
      <h1>YouTube Video Listing</h1>
      <input
  type="text"
  placeholder="Search videos..."
/>
      <VideoList />
    </div>
  );
}

export default App;

