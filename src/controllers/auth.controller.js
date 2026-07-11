const userModule = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const registerUser = async (req, res) => {
    const { userName , email , password , role="user" } = req.body;

    const isUserAlreadyExists = await userModule.findOne({
        $or: [
            { userName },
            { email }
        ]
    });
    
    if(isUserAlreadyExists){
        return res.status(409).json({
            message : "User Already Exists"
        })
    };

    const hash = await bcrypt.hash(password,10);

    const user = await userModule.create({
        userName,
        email,
        password:hash,
        role
    });

    const token = jwt.sign({ 
        id: user._id,
        role : user.role
    },process.env.JWT_SECRET);
    
    res.cookie("token", token);

    res.status(201).json({
        message : "User Created Successfully",
        user: {
            id : user._id,
            userName : user.userName,
            email : user.email,
            password: user.password,
            role : user.role,
        }
    })
}

const loginUser = async (req, res) => {
     const { userName, email, password } = req.body

     const user = await userModule.findOne({
        $or: [
            { userName },
            { email }
        ]
     });
     
     if(!user){
        return res.status(409).json({
            message : "Invalied Credential"
        })
     };
   
     const isPassWord = await bcrypt.compare(password, user.password);
     
     if(!isPassWord){
        return res.status(409).json({
            message : "Invalid Credential"
        })
     };

     const token = jwt.sign({
        id : user._id,
        role: user.role
     },process.env.JWT_SECRET);

     res.cookie("token" , token);
     
     res.status(200).json({
        message : "User loged successfuly",
        user : {
            userName : user.userName,
            email : user.email,
            password : user.password,
            role : user.role
        }
    });
}

const logoutUser = async (req, res) => {
    res.clearCookie("token")
    res.status(200).json({
        message : "User Logged Out"
    })
}

module.exports = { registerUser, loginUser, logoutUser }