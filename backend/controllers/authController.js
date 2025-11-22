const User = require('../models/User');
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req,res) => {
    try{
        const { email, name, phone, password, designation } = req.body;

        const exists = await User.findOne({ email });
        if(exists){
            return res.status(400).json({message: "Email already exists"});

        }
        const hashed = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,email,phone,
            password: hashed,
            designation
        });
        res.status(201).json({message: "Registered Successfully"});
    }catch(err){
        res.status(500).json({message: "Server Error"});
    }
};

exports.login = async (req,res) => {
    try{
        const { email,password } = req.body;

        const user = await User.findOne({ email });
        if(!user) return res.status(400).json({message: "Invalid Credentials"});

        const match = await bcrypt.compare(password, user.password);
        if(!match) return res.status(400).json({message: "Invalid Credentials"});

        const token = jwt.sign(
            {
                id: user._id,
                name: user.name,
                email: user.email,
                designation: user.designation
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );
        res.json({ token,user });

    } catch(err){
        res.status(500).json({message: "Server Error"});
    }
};