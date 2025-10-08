const User = require("../models/user-model");

const bcrypt= require("bcrypt")

const createUser = async (userData) => {
    // user data= { username: "", password: " "}
    //encrypt the password and store the user 
    // w encrypted password
  try {
    const salt= await bcrypt.genSalt();
    // leaving it open auto makes it 10 characters 
    const hashedPassword= await bcrypt.hash(userData.password,salt);
    const secureUserData= {
        username: userData.username,
        password: hashedPassword
    }
    // we have to update the object w new data
    await User.create(secureUserData);
    const newUser= await User.find({
        username: userData.username,
    }).select("-password");
    // .select can either remove from res or provide 
    return newUser;
  } catch (error) {
    throw error
  }
};

module.exports= {
    createUser, 
}
