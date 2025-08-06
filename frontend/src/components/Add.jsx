import { useState } from 'react';
import axios from 'axios';
import './add.css';
import { useNavigate } from 'react-router-dom';

const Add = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    phone: '', 
    gender: '',
    bloodgroup: '',
    email: '',
    password: '',
    confirmpassword: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validateForm = () => {
    if (!formData.name || !formData.age || !formData.phone || !formData.gender || 
        !formData.bloodgroup || !formData.email || !formData.password || !formData.confirmpassword) {
      setError("All fields are required");
      return false;
    }
    
    if (formData.password !== formData.confirmpassword) {
      setError("Passwords do not match");
      return false;
    }
    
    if (formData.phone.length !== 10 || !/^\d+$/.test(formData.phone)) {
      setError("Phone number must be 10 digits");
      return false;
    }
    
    setError('');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }
    
    try {
      const response = await axios.post('http://localhost:3000/', {
        name: formData.name,
        age: Number(formData.age),
        bloodgroup: formData.bloodgroup,
        gender: formData.gender,
        phone: formData.phone,
        email: formData.email.toLowerCase().trim(),
        password: formData.password,
        confirmpassword: formData.confirmpassword
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      if (response.status === 201) {
        alert(response.data.msg || "Registration successful!");
        setTimeout(() => navigate('/show'), 1000);
      }
    } catch (error) {
      if (error.response) {
        const errorMsg = error.response.data?.msg || 
                        error.response.data?.message || 
                        error.response.statusText || 
                        "Registration failed";
        setError(errorMsg);
      } else if (error.request) {
        setError("No response from server. Please try again later.");
        console.error("No response received:", error.request);
      } else {
        setError("Request setup error. Please check your connection.");
        console.error("Request setup error:", error.message);
      }
    }
  };

  return (
    <div className="registration-container">
      <h2>Become a Blood Donor</h2>
      <br/>
      {error && <div className="error-message">{error}</div>}
      
      <form className="registration-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            placeholder="Enter your full name"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="age">Age</label>
          <input
            type="number"
            id="age"
            name="age"
            value={formData.age}
            placeholder="18-65 years"
            onChange={handleChange}
            min="18"
            max="65"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            placeholder="10-digit mobile number"
            onChange={handleChange}
            pattern="[0-9]{10}"
            required
          />
        </div>

        <div className="form-group">
          <label>Gender</label>
          <div className="radio-group" required>
            <label>
              <input 
                type="radio" 
                name="gender" 
                value="male" 
                checked={formData.gender === 'male'}
                onChange={handleChange} 
              />
              Male
            </label>
            <label>
              <input 
                type="radio" 
                name="gender" 
                value="female" 
                checked={formData.gender === 'female'}
                onChange={handleChange} 
              />
              Female
            </label>
            <label>
              <input 
                type="radio" 
                name="gender" 
                value="other" 
                checked={formData.gender === 'other'}
                onChange={handleChange}
              />
              Other
            </label>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="bloodgroup">Blood Group</label>
          <select 
            id="bloodgroup" 
            name="bloodgroup" 
            value={formData.bloodgroup} 
            onChange={handleChange} 
            required
          >
            <option value="">Select your blood group</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            placeholder="Enter your email"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            placeholder="Create a password"
            onChange={handleChange}
            minLength="6"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="confirmpassword">Confirm Password</label>
          <input
            type="password"
            id="confirmpassword"
            name="confirmpassword"
            value={formData.confirmpassword}
            placeholder="Confirm your password"
            onChange={handleChange}
            minLength="6"
            required
          />
        </div>

        <button type="submit" className="submit-btn">Register as Donor</button>
      </form>
    </div>
  );
};

export default Add;