import axios from 'axios'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const GetAlbum = () => {
    const { albumId } = useParams()
    const [album, setAlbum] = useState(null)

    useEffect(() => {
        const fetchAlbum = async () => {
            try {
                const response = await axios.get(`http://localhost:3000/api/music/albums/${albumId}`, { withCredentials: true })
                console.log(response.data.album)
                setAlbum(response.data.album)
            } catch (error) {
                console.error('Error fetching album:', error)
            }
        }

        fetchAlbum()
    }, [albumId])

  return (
    <section>
        <h1>Get Album</h1>
        {album ? (
            <div>
                <h2>{album.title}</h2>  
                <p>Artist: {album.artist.username}</p>
                <h3>Musics:</h3>
                {album.musics.length > 0 ? (
                    album.musics.map((music) => (
                        <div key={music._id}>
                            <h4>{music.title}</h4>
                            <audio controls>
                                <source src={music.url} type="audio/mpeg" />
                                Your browser does not support the audio element.
                            </audio>
                        </div>
                    ))
                ) : (
                    <p>No musics found in this album.</p>
                )}  
            </div>
        ) : (
            <p>Loading album...</p>
        )}
    </section>
  )
}
export default GetAlbum