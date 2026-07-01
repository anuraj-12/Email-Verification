
import {model , Schema } from "mongoose"
import { required } from "zod/mini"

const userSchema = new Schema ({
  username:{
    type:String,
    required:true
  },
    email:{
    type:String,
    required:true
  },
    password:{
    type:String,
    required:true
  },
  isVerify:{
    type:Boolean,
    default:false
  }, 

  verificationCode:String

},  {timestamps:true}
)

 export const User = model ("User" , userSchema)