require('dotenv').config();
const userModel = require('../model/user.model');
const jwt = require('jsonwebtoken');
const blacklistModel = require('../model/blacklist.model');

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  public
const registerUser = async (req, res) => {
  try {
    const { email, username, password } = req.body;

    const isUserExists = await userModel.findOne({
      $or: [{ email }, { username }]
    });

    if (isUserExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await userModel.create({
      email,
      username,
      password
    });

    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "200d" }
    );

    res.cookie("token", token);

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        email: user.email,
        username: user.username
      },
      token: token
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  public
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });

    if (user && (await user.comparePassword(password))) {
      const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "200d" }
      );

      res.cookie("token", token);

      res.json({
        message: "Login successful",
        user: {
          id: user._id,
          email: user.email,
          username: user.username
        },
        token: token
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @decription clear token from user cookie and add the token in blacklist
// @route get /api/auth/logout
//@acess public
const logoutUser = async(req,res)=>{
  try{
    const token = req.cookies.token;
    if(token){
      await blacklistModel.create({ token });
      res.clearCookie("token");
      return res.json({ message: "Logged out successfully" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

/**
 * @name getMe
 * @description get the current logged in user details.
 * @access private
 */
async function getMe(req, res) {

    const user = await userModel.findById(req.user.id)



    res.status(200).json({
        message: "User details fetched successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })

}


module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  getMe
};