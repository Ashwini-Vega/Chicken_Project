const jwt = require('jsonwebtoken');
const User = require('../models/User');
const bcrypt = require('bcrypt')
 const loginuser = async (req,res)=>{
    const {email,password}=req.body;
    const user = await User.findOne({email});
    if(!user){
        res.status(401).json({message:"Invalid User or Password"});
    }
    const isMatch= await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.status(401).json({message:"Invalid Password"});
    }
    const token = jwt.sign(
  { id: user._id, role: user.role }, // ✅ Include 'id' in payload
  process.env.JWT_SECRET,
  { expiresIn: '1h' }
);

    res.json({token,user:{id:user._Id,name:user.name,email:user.email,role:user.role}});
}
module.exports={
    loginuser
}