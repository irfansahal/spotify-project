const express = require('express');
const authRouter = require('../controllers/auth.controller');


const router = express.Router();

router.post("/register", authRouter.registerUser);

router.post("/loginUser", authRouter.loginUser)

router.post("/logout", authRouter.logoutUser)

module.exports = router