import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Login from './pages/login'
import Register from './pages/register'
import UploadMusic from './pages/uploadMusic'
import UploadAlbum from './pages/uploadAlbum'
import GetMusics from './pages/getMusics'
import GetAllAlbum from './pages/getAllAlbum'
import GetAlbum from './pages/getAlbum'
import ArtistTools from './pages/artistTools'
import Home from './pages/home'
function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/uploadMusic' element={<UploadMusic />} />
        <Route path='/uploadAlbum' element={<UploadAlbum />} />
        <Route path='/getMusics' element={<GetMusics />} />
        <Route path='/getAllAlbum' element={<GetAllAlbum />} />
        <Route path='/getAlbum/:albumId' element={<GetAlbum />} />
        <Route path='/artistTools' element={<ArtistTools />} />
        <Route path='*' element={<h1>404 Not Found</h1>} />
      </Routes>
    </Router>
  )
}
export default App
