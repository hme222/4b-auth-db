const User = require("../models/user-model");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const { token } = require("morgan");

dotenv.config();

const createUser = async (userData) => {
  // user data= { username: "", password: " "}
  //encrypt the password and store the user
  // w encrypted password
  try {
    const salt = await bcrypt.genSalt();
    // leaving it open auto makes it 10 characters
    const hashedPassword = await bcrypt.hash(userData.password, salt);
    const secureUserData = {
      username: userData.username,
      password: hashedPassword,
    };
    // we have to update the object w new data
    await User.create(secureUserData);
    const newUser = await User.find({
      username: userData.username,
    }).select("-password");
    // .select can either remove from res or provide
    return newUser;
  } catch (error) {
    throw error;
  }
};

const loginUser = async (userData) => {
  try {
    // get back the correct user based on the given username
    //userData.username
    // find- returns an array
    // findOne - returns a single object
    // we'll use findOne instead so we can
    // directly access the password property
    const user = await User.findOne({
      username: userData.username,
    });
    if (!user) {
      throw "User not found";
    }
    // compare the incoming password
    // with the user's password in the DB
    const isCorrectPassword = await bcrypt.compare(
      userData.password,
      user.password
    );

    // if the password is correct, generate a token
    if (isCorrectPassword) {
      //generate token

      //jwt.sign({payload}, secrect_key)
      //{payload} - data you want to send with the token (typically user data)
      //secret_key- encrypting string that we setup in our .env file.
      // this key is specific to our application so we'll use this to verify
      // the token generated is from our app
      //{options}- can add diff properties to the token
      // commonly we add {expires in '1hr'} for the expire time where you
      //specify how long you want the token to last until the user needs another
      const token = jwt.sign(
        { username: user.username },
        process.env.JWT_SECRET_KEY,
        { expiresIn: "1hr" }
      );
      return token
    } else {
      throw "login failed";
    };
  } catch (error) {
    throw error;
  }
};

module.exports = {
  createUser,
  loginUser,
};
