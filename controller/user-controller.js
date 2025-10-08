const User = require("../models/user-model");

const bcrypt = require("bcrypt");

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
        username: userData.username
     });
     if(!user) {
        throw "User not found"
     };
    // compare the incoming password
    // with the user's password in the DB
    const isCorrectPassword= await bcrypt.compare(userData.password, user.password)
    return isCorrectPassword;
  } catch (error) {
    throw error
  }
};


module.exports = {
  createUser, loginUser
};
