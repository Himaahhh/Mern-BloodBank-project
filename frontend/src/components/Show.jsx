import { useNavigate } from "react-router-dom";
import { useState , useEffect } from "react";
import axios from "axios";
import './show.css';


const Show = () => {
    const [data, setData] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const display = async () => {
            const response = await axios.get('http://localhost:3000')
            // console.log(response.data.data);
            setData(response.data.data)
        }
        display()
    }, [])

    const del = async (id) => {
        try {
            // console.log(id);
            const response = await axios.delete(`http://localhost:3000/${id}`)
            if (response.status == 200) {
                alert('data deleted successfully')
                location.reload()
            }
            else {
                alert('Failed to delete data')
            }
        } catch (error) {
            alert(error)
        }
    }

    const edit = (id) => {
        navigate(`/edit/${id}`)
    }
   
    const goBack = (e) => {
        navigate('/add');
    }

    
    return (
        <div className="form-card">
            <h2>Details of the Blood Donors</h2>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Phone</th>
                        <th>Gender</th>
                        <th>Blood Group</th>
                        <th>Email</th>
                        <th>Password</th>
                        <th>Confirm Password</th>
                        <th>Action</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        data.map((item) => (
                            <tr key={item._id}>
                                <td>{item.name}</td>
                                <td>{item.age}</td>
                                <td>{item.phone}</td>
                                <td>{item.gender}</td>
                                <td>{item.bloodgroup}</td>
                                <td>{item.email}</td>
                                <td>{item.password}</td>
                                <td>{item.confirmpassword}</td>

                            
                                <td>
                                    <button className="first-child" onClick={() => edit(item._id)}>Edit</button>
                                </td>
                                <td>
                                    <button className="last-child" onClick={() => del(item._id)}>Delete</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
            <button className="back-btn" onClick={goBack}>Go Back</button>
        </div>
    )
}

export default Show;