import {useNavigate} from 'react-router-dom'
const ArtistTools = () => {
    const navigate = useNavigate();
    return (
        <div>
            <h1>Artist Tools</h1>
            <ul>
                <li><button onClick={() => navigate('/uploadMusic')}>Upload Music</button></li>
                <li><button onClick={() => navigate('/uploadAlbum')}>Upload Album</button></li>
            </ul>
        </div>
    );
}
export default ArtistTools;