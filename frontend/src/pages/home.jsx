import {useNavigate} from 'react-router-dom'
const Home = () => {
    const navigate = useNavigate();
    return (
        <div>
            <h1>Welcome to the Music App</h1>
            <p>Discover and enjoy your favorite music!</p>
            <p>Get started by logging in or registering.</p>
            <button onClick={() => navigate('/login')}>Login</button>
            <button onClick={() => navigate('/register')}>Register</button>
        </div>
    );
}
export default Home;