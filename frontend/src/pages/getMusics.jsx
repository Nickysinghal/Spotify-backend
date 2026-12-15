import { useEffect, useState } from "react";
import axios from "axios";
import {useNavigate} from 'react-router-dom';
const GetMusics = () => {
  const navigate = useNavigate();
  const [allMusics, setAllMusics] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/music", { withCredentials: true })
      .then((response) => {
        console.log(response.data);
        setAllMusics(response.data.musics);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  }, []);

  return (
    <section>
      <h1>All Musics feed</h1>
      {allMusics.length > 0 ? (
        allMusics.map((music) => (
          <div key={music._id}>
            <h3>{music.title}</h3>
            <p>Artist: {music.artist.username}</p>
            <audio controls>
              <source src={music.uri} type="audio/mpeg" />
              your browser does not support the audio element.
            </audio>
          </div>
        ))
      ) : (
        <p>No musics found.</p>
      )}

      <button onClick={() => navigate('/getAllAlbum')}>See All Albums</button>
      <h3>Search for album</h3>
      <form onSubmit={(e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const albumId = formData.get('albumId');
        navigate(`/getAlbum/${albumId}`);
      }}>
        <label htmlFor="albumId">Album ID:</label>
        <input type="text" name="albumId" id="albumId" placeholder="Enter Album ID" />
        <button type="submit">Search</button>
      </form>
    </section>
  );
};

export default GetMusics;
