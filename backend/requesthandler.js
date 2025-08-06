import sampleSchema from './sample.model.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';


export async function show(req, res) {
    try {
        const data = await sampleSchema.find({})
        res.send({ data })
    } catch (error) {
        res.status(500).send("Failed to fetch data");
    }
    // console.log('hi');
}


export async function add(req, res) {
  try {
    const { name, age, bloodgroup, gender, phone, email, password, confirmpassword } = req.body;
    
    // Validation
    if (!name || !age || !bloodgroup || !gender || !phone || !email || !password || !confirmpassword) {
      return res.status(400).json({ msg: "All fields are required" });
    }
    
    if (password !== confirmpassword) {
      return res.status(400).json({ msg: "Passwords do not match" });
    }

    // Check if email exists
    const existing = await sampleSchema.findOne({ email });
    if (existing) {
      return res.status(400).json({ msg: "Email already registered" });
    }

    // Hash password
    const saltRounds = 10;
    const hspwd = await bcrypt.hash(password, saltRounds);

    // Create user (without confirmpassword)
    const newUser = await sampleSchema.create({
      name,
      age,
      bloodgroup,
      gender,
      phone: String(phone), // Ensure phone is string
      email,
      password: hspwd
    });

    return res.status(201).json({
      msg: "Registration successful",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email
      }
    });
  } catch (error) {
    console.error("Registration error:", error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ msg: error.message });
    }
    return res.status(500).json({ msg: "Server error during registration" });
  }
}

export async function del(req, res) {
    try {
        // console.log("hi");
        console.log(req.params);
        const { id } = req.params;
        console.log(id);
        await sampleSchema.deleteOne({ _id:id});  // fixed `id` to `_id`
        res.status(200).send("data deleted")
    }
    catch (error) {
        res.status(400).send("data delete failed")  // minor typo fix
    }
}


export async function update(req, res) {
   try {
        //  console.log(req.body);
     const {id}=req.params
   const { name, age, phone, bloodgroup, gender, email, password, confirmpassword, } = req.body;
    console.log(name, age, phone, bloodgroup, gender);
        await sampleSchema.updateOne({ _id:id }, { name, age, phone, bloodgroup, gender, email, password, confirmpassword, });
        res.send("Data updated")
    } catch (error) {
        console.error(error);
        res.status(500).send("Data update failed")
    }
}


export async function getOneData(req,res) {
    // console.log(req.params);                                                        
    const {id}=req.params
    //  console.log(id);
    const data = await sampleSchema.find({_id:id});
    //  console.log(data);
    res.status(200).send({data})
}


//LOGIN
export async function login(req, res) {
  const { email, password } = req.body;
  try {
    const user = await sampleSchema.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
    return res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ message: 'Server error during login' });
  }
}



