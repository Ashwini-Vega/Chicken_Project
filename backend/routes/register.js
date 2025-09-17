// routes/registerRoute.js
const express = require('express');
const { registerUser, getAllUsers, createStaff } = require('../controller/register');
const router = express.Router();

router.post("/register", registerUser);
router.get("/getallusers",getAllUsers);
router.post("/addstaff",createStaff);
module.exports = router; // 
