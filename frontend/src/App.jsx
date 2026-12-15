import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Login from './pages/login'
import Register from './pages/register'
import UploadMusic from './pages/uploadMusic'
import UploadAlbum from './pages/uploadAlbum'
import GetMusics from './pages/getMusics'
import GetAllAlbum from './pages/getAllAlbum'
import GetAlbum from './pages/getAlbum'

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/uploadMusic' element={<UploadMusic />} />
        <Route path='/uploadAlbum' element={<UploadAlbum />} />
        <Route path='/' element={<GetMusics />} />
        <Route path='/getAllAlbum' element={<GetAllAlbum />} />
        <Route path='/getAlbum/:albumId' element={<GetAlbum />} />
        <Route path='*' element={<h1>404 Not Found</h1>} />
      </Routes>
    </Router>
  )
}
export default App
