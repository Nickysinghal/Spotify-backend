import axios from 'axios';
import { useEffect, useState } from 'react';

const GetAllAlbum = () => {
    const [allAlbums, setAllAlbums] = useState([

    ]);

    const fetchAlbums = async () => {
        try {
            const response = await axios.get('http://localhost:3000/api/music/albums', { withCredentials: true });
            console.log(response.data.albums);
            setAllAlbums(response.data.albums);
        } catch (error) {
            console.error('Error fetching albums:', error);
        }
    };

    useEffect(() => {
        fetchAlbums();
    }, []);

    return (
        <section>
            <h1>All Albums</h1>
            {allAlbums.length > 0 ? (
                allAlbums.map((album) => (
                    <div key={album._id}>
                        <h2>{album.title}</h2>
                        <p>{album.artist.username}</p>
                    </div>
                ))
            ) : (
                <p>No albums found.</p>
            )}
        </section>
    );
}

export default GetAllAlbum;