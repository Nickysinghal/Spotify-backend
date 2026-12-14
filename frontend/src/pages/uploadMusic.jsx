import axios from "axios";
const UploadMusic = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        axios.post('http://localhost:3000/api/music/upload', formData,{withCredentials:true})
            .then(response => {
                console.log(response.data);
                // Handle successful upload
            })
            .catch(error => {
                console.error('Error:', error);
            });
    };

 return (
    <section className="upload-music">
        <form onSubmit={handleSubmit}>
            <label htmlFor="title">Title</label>
            <input type="text" placeholder="Title" name="title" id="title"></input>
            <label htmlFor="music">Music</label>
            <input type="file" name="music" id="music"></input>
            <button type="submit">Upload</button>
        </form>
    </section>
  )
}
export default UploadMusic;