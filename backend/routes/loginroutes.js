const express = require('express');
const { loginuser } = require('../controller/login.js');
const router = express.Router();
router.post("/login",loginuser);

module.exports=router;