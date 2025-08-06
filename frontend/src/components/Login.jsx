import React,{ useState }from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './login.css';


export const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.post('http://localhost:3000/login', formData, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      // Store the authentication data
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      console.log('Login successful',response.data);
      toast.success("Successfully logged in!");
      
      // Navigate after successful login
      navigate('/show');
      
    } catch (err) {
      let errorMessage = 'Login failed';
      
      if (err.response) {
        // Server responded with error status
        errorMessage = err.response.data?.message || 'Invalid credentials';
      } else if (err.request) {
        // No response received
        errorMessage = 'No response from server. Please check your connection.';
      } else {
        // Request setup error
        errorMessage = 'Error setting up login request';
      }
      
      setError(errorMessage);
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleLogin}>
        <h2>Login</h2>
        {error && <div className="error-message">{error}</div>}
        
        <div className="form-group">
          <label>Email:</label>
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            required 
          />
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input 
            type="password" 
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            minLength="6"
          />
        </div>
        
        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  );
};

export default Login;