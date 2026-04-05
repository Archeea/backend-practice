const express = require('express');
const app = express();
const users =[]; // temporary in-memory storge
app.use(express.json());

// test route
app.get('/', (req, res) => {
  res.send("API is working");
});

// register route
app.post('/api/users/register', (req, res) => {
  console.log("BODY:", req.body);

  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Missing fields" });
  }
  //check if user already exists
  const userExists = users.find(user => user.email== email);
  if (userExists){
    return res.status(400).json({message:"User already exists"});
  }
  //store new user
  const newUser ={email,password};
  users.push(newUser);

  console.log("USERS:",users);


  res.status(201).json({
    message: "User registered",
    user :newUser
  });
});
// login route
app.post('/api/users/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const user = users.find(user => user.email === email);

  if (!user) {
    return res.status(401).json({ message: "User not found" });
  }

  if (user.password !== password) {
    return res.status(401).json({ message: "Invalid password" });
  }

  res.status(200).json({
    message: "Login successful",
    user
  });
});
app.listen(3000, () => {
  console.log("Server running on port 3000");
});