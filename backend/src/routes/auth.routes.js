const {Router} = require('express');
const authRoutes = Router();
const authController = require('../controller/auth.controller')
const authMiddleware = require('../middlewares/auth.middleware');
/**
 * @ route POST/api/auth/reqister
 * @ access Public
 * @ desc new user registeration
 */
authRoutes.post('/register', authController.registerUser);
/**
 * @ route POST/api/auth/login
 * @ access Public
 * @ desc user login with email and password
 */
authRoutes.post('/login', authController.loginUser);

/**
 * @ route GET /api/auth/logout
 * @ description clear token from user cookie and add the token in       blacklist
 * @ access public
 */
authRoutes.get("/logout", authController.logoutUser);

/**
 * @route GET /api/auth/get-me
 * @description get the current logged in user details
 * @access private
 */
authRoutes.get("/get-me", authMiddleware.authUser, authController.getMe);

module.exports = authRoutes;