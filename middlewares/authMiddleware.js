const jwt = require("jsonwebtoken");
const dotenv = require('dotenv').config();

const verifyToken = (req, res, next) => {
    let token;
    let authHeader = req.header = req.headers.Authorization || req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer")) {
        token = authHeader.split(" ")[1];

        if (!token) {
           return res.status(401).json({ error: "Acces Denied, No token provided" });
        }
        try {
            const decode = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decode;
            console.log("The decode user is : ", req.user);
            next();
        } catch (error) {
             res.status(400).json({ error: "Token is not valid" });
        }
    }
};
module.exports = verifyToken;