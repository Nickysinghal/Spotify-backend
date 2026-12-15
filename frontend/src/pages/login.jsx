import axios from 'axios';
import {useNavigate}from 'react-router-dom';
const Login = () => {
   const navigate = useNavigate();
   const handleSubmit = async (e) => {
      e.preventDefault();
     
      // Handle form submission logic here
      const formData = new FormData(e.target);
      await axios.post('http://localhost:3000/api/auth/login',
         { username: formData.get('username'), password: formData.get('password') },
         {withCredentials: true})
      .then(response => {
        console.log(response.data);
        // Redirect to home page or show success message
        if(response.data.user.role === 'user'){
        navigate('/getMusics')
        }else{
          navigate('/artistTools')
        }

      }).catch(error => {
        console.error('Error:', error);
      });
      
    }
  return (
   
    <section>
    <form onSubmit={handleSubmit}>
      <label>Username</label>
      <input type="text" placeholder="Username" name="username"></input>
      <label>Password</label>
      <input type="password" placeholder="Password" name="password"></input>
      <button type="submit">Login</button>
      <p>Don't have an account? <button onClick={() => navigate('/register')}>Register</button></p>
    </form>
    </section >
  )
}
export default Login