import { useEffect, useState } from "react";
import axios from "axios";

const GetMusics = () => {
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
    </section>
  );
};

export default GetMusics;
