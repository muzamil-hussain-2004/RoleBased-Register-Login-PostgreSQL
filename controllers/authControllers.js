const bcrypt = require('bcryptjs');
const db = require('../config/dbConnect');
const jwt = require ('jsonwebtoken');
const dotenv = require('dotenv').config();

const register = async (req, res) => {
  const { name, password, role } = req.body;
  try {
    
  const hasedPass = await bcrypt.hash(password, 10);
  await db.query('INSERT INTO users (name,password,role) VALUES ($1,$2,$3)', [name, hasedPass, role])
  res.status(201).json({ message: `user ${name} registered successfully` });
  } catch (error) {
    res.status(500).json({error: "something went wrong"});
  }
}
const login = async (req,res) => {
try {
  const { name,password } = req.body;
  const result = await db.query('SELECT * FROM users WHERE name=$1',[name]);
  if (result.rowCount === 0) return res.status(400).json({error: "user not found"});

  const valid = await bcrypt.compare(password, result.rows[0].password);
  if (!valid) return res.status(400).json({error: "invalid credentials"});

  const token = jwt.sign(
    {id: result.rows[0].id, role: result.rows[0].role},
    process.env.JWT_SECRET, 
    { expiresIn: '1h'}
  );
  res.status(200).json({message: "Login Sucessfull", token});

} catch (error) {
  res.status(500).json({error: "something went wrong"});
}

}
module.exports = {
  register,
  login
};