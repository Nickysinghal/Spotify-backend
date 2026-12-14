import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Login from './pages/login'
import Register from './pages/register'
import UploadMusic from './pages/uploadMusic'

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<h1>Welcome to the Music Upload App</h1>} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/uploadMusic' element={<UploadMusic />} />
      </Routes>
    </Router>
  )
}
export default App
