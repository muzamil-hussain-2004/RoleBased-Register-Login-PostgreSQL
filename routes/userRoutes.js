const express = require('express');
const router = express.Router();
const verifyToken = require('../middlewares/authMiddleWare');
const authorizeRoles = require('../middlewares/roleMiddleware');

router.get('/admin', verifyToken, authorizeRoles("admin"), (req, res) => {
    res.json({ message: "admin" })
})

router.get('/users', verifyToken,authorizeRoles("admin","user","manager"), (req, res) => {
    res.json({ message: "well come user" });
})

router.get('/manager', verifyToken,authorizeRoles("admin","manager"), (req, res) => {
    res.json({ message: "well come manager" });
});

module.exports = router