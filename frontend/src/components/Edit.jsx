import { useEffect , useState } from "react";
import axios from "axios";
import { useNavigate , useParams } from "react-router-dom";
import './edit.css';

 
 const Edit = () => {
  const { id } = useParams();
  const [data, setData] = useState({
    name: '',
    age: '',
    phone: '',
    gender: '',
    bloodgroup: '',
    email: '',
    password: '',
    confirmpassword: ''
  });

  
  const navigate = useNavigate();

  useEffect(() => {
    const display = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/data/${id}`);
        console.log(response.data.data[0]);
        setData(response.data.data[0]);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    display();
  }, [id]);


  const handleChange = (e) => {
    setData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(data);
    
     // Check if password and confirm password match
    if (data.password !== data.confirmpassword) {
      alert("Passwords don't match!");
      return;
    }
    
    try {
      const response = await axios.put(`http://localhost:3000/${id}`, data);
      if (response.status === 200) {
        alert('Data updated successfully');
        navigate('/show');
      } else {
        alert('Failed to update data');
      }
    } catch (error) {
      console.error(error);
      alert('Error updating data');
    }
  };
  
  
  return (
    <div className="registration-container">
      <h2>Edit your details</h2>
      <br/>
      
     <form className="registration-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={data.name}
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
            value={data.age}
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
            value={data.phone}
            placeholder="10-digit mobile number"
            onChange={handleChange}
            pattern="[0-9]{10}"
            required
          />
        </div>

        <div className="form-group">
          <label>Gender</label>
          <div className="radio-group">
            <label>
             <input 
               type="radio" 
               name="gender" 
               value="male" 
               checked={data.gender === 'male'}
               onChange={handleChange} 
               required 
              />
              Male
            </label>
            <label>
             <input 
               type="radio" 
               name="gender" 
               value="female" 
               checked={data.gender === 'female'}
               onChange={handleChange} 
               required 
              />
              Female
            </label>
            <label>
             <input 
               type="radio" 
               name="gender" 
               value="other" 
               checked={data.gender === 'other'}
               onChange={handleChange} 
               required 
              />
              Other
            </label>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="bloodgroup">Blood Group</label>
          <select id="bloodgroup" name="bloodgroup" value={data.bloodgroup} onChange={handleChange} required>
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
            value={data.email}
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
            value={data.password}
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
            value={data.confirmpassword}
            placeholder="Confirm your password"
            onChange={handleChange}
            minLength="6"
            required
          />
        </div>

        <button type="submit" className="submit-btn">Update</button>
      </form>
    </div>
  );
};

export default Edit;