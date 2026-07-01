import jwt from "jsonwebtoken"


export const generateAccessToken =  (user) =>{
  return jwt.sign(
    {
      username: user.username,
      userID: user._id.toString(),
    },
    process.env.ACCESS_TOKEN,
    { expiresIn: "5m" },
  );
}

export const generateRefreshToken = (user) =>{
  return jwt.sign({
   userID:user._id.toString()
  }, process.env.REFRESH_TOKEN,
  {expiresIn:"7d"}
)
}
