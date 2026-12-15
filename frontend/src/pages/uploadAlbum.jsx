import axios from 'axios';
import {useNavigate} from 'react-router-dom';
const UploadAlbum = () => {
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);    
        axios.post('http://localhost:3000/api/music/album', {
            title: formData.get('title'),
            musics: formData.get('musics').split(',').map(id => id.trim())
        }, {withCredentials: true})
            .then(response => {

                console.log(response.data);
            })
            .catch(error => {
                console.error('Error:', error);
            });
    };

    return (
        <section>
        <form onSubmit={handleSubmit}>
        
            <h3>Enter album details</h3>
            <label>Album Title</label>
            <input type="text" placeholder="Album Title" name="title"></input>
            <label>Musics</label>
            <input type="text" placeholder="Music IDs (comma separated)" name="musics"></input>
            <button type="submit" onClick={() => navigate('/artistTools')}>Upload Album</button>
        </form>
        </section>
    )
}

export default UploadAlbum