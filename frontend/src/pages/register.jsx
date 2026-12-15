import {useNavigate} from 'react-router-dom'
import axios from 'axios'

const Register = () => {
    const navigate = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
        const formData = new FormData(e.target);
        axios.post('http://localhost:3000/api/auth/register', {
            username: formData.get('username'),
            email: formData.get('email'),
            password: formData.get('password'),
            role: formData.get('role')
        },{withCredentials: true}).then(response => {
            console.log(response.data);
            // Redirect to login page or show success message
            navigate('/login');
        }).catch(error => {
            console.error('Error:', error);
        });
    }
    return (
        <>
        <h1>Register</h1>
        <h4> Enter your details</h4>
        <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input type="text" placeholder="Username" name="username"></input>

        <label>Email</label>
        <input type="email" placeholder="Email" name="email"></input>

        <label>Password</label>
        <input type="password" placeholder="Password" name="password"></input>

        <label>Role</label>
        <select name="role">
            <option value="user">user</option>
            <option value="admin">artist</option>
        </select>
        <button type="submit">Register</button>
        </form>
        <p>Already have an account? <button onClick={() => navigate('/login')}>Login</button></p>
        </>
    )
       
}

export default Register