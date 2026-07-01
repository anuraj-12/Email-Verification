export const  email_verification = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verification</title>

  <style>
.container{
  background-color: rgb(219, 219, 218);
  width: 400px;
  margin: 5rem auto;
  padding: 2rem 3rem;
  display: flex;
  flex-direction: column;
  align-items: center;
    border-radius: 10px;
}    
  .verify-head{

    background-color: rgb(7, 192, 96);
    width: 100%;
    text-align: center;
    padding: 1rem;
    border-radius: 10px;
    color: whitesmoke;

    

  }
  .code{
    background-color:rgba(13, 171, 189, 0.252);
    padding: 1rem;
    width: 60%;
    text-align: center;
    font-size: 18px;
    cursor: pointer;
    border-radius: 10px;
  }

  </style>
</head>
<body>
  <div class="container">
    <h2 class="verify-head">Email Verification</h2> 
    <p>Hello ,
      Thank you for signing up? please confirm your email address by entering code below.
    </p>
    <h2 class="code"> {verificationCode} </h2>
  </div>
</body>
</html>

`;