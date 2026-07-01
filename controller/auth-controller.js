import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import { User } from "../models/userSchema.js"
import {generateAccessToken , generateRefreshToken} from "../utils/generateToken.js"
import { sendVerificationCode } from "../middleware/email.config.js";



// userRegister
export const userRegister = async (req,res) =>{
  try {
    const { username, email, password} = req.body;

    if (!username || !email || !password) {
      return res.status(401).json({ message: "All field are required" });
    }
    const userExist = await User.findOne({ email });

    if (userExist) {
      return res.status(401).json({ message: "Email Already Exist!" });
    }
    
    const passwordHash = await bcrypt.hash(password, 12);
    const verificationCode = Math.floor(
      1000000 + Math.random() * 9000000,
    ).toString();  



    const user = await User.create({
      username,
      email,
      password: passwordHash,
      verificationCode,
    });

    
     await sendVerificationCode(user.email, user.verificationCode);

    const access_token = generateAccessToken(user);
    const refresh_token = generateRefreshToken(user);

    
    

    res.cookie("jwt", refresh_token, {
      httpOnly:true,
      secure:false,
      sameSite:'lax',
      maxAge:7*24*60*60*1000
    });

    return res.status(201).json({
      message:"Register Successfully!",
      access_token,
    })

  } catch (error) {
    return res.status(401).json({message:error.message})
  }
}




export const verifyEmail = async (req,res) =>{
  try {

    const {code} =  req.body
    console.log(req.body)
   const user =  await User.findOne({
    verificationCode:code
   })
   console.log(user)
    

   if(!user){
    return res.status(401) .json({message:"invalid and expires code"})

   }

   user.isVerify = true;
   user.verificationCode = undefined
   await user.save()


  } catch (error) {
    console.log("error from verify:", error)
    
  }
}


// refrsehtoken
export const  refresh = async(req ,res) =>{
  const  cookies = req.cookies;
  if(!cookies){
    return res.status(401).json({message:"Unauthorized"})
  }

const refreshToken = cookies.jwt;

jwt.verify(refreshToken,process.env.REFRESH_TOKEN,
  async(err , decoded) =>{

  if(err){

    return res.status(403).json({message:"forbidden"})
  }

})

  const user = await User.findById(decoded._id );
  if(!user){
    return res.status(401).json({message:"user not found"})
  }

  const newAccessToken = generateAccessToken(user);

return res.status(200).json({
  message:"Generate Access Token",
  newAccessToken
})

}



