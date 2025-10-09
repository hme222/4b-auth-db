const express = require("express");
const router = express.Router();

const { createUser, loginUser } = require("../controller/user-controller");

router.post("/", async (req, res) => {
  try {
    const newUser = await createUser(req.body);
    res.json({
      message: "Success",
      payload: newUser,
    });
  } catch (error) {
    res.status(500).json({
      message: "failure",
      payload: "User could not be created",
    });
  }
});


//login 
router.post("/login", async (req,res) => {
    try {
        // const loginStatus= await loginUser(req.body)

        // if(loginStatus) {
        // res.json({
        //     message: "Success",
        //     payload: "Login Successful"
        // })
        // } else {
        //     // throwinng a custom error, saying tht loginStatus is false meaning
        //     //login failed, gets propagated to the catch block
        //     throw "login failed :/ "
        // }
        const token= await loginUser(req.body);
        res.json({
          message: "Success!",
          payload: token
        })
    } catch (error) {
         res.json({
        message: "failure",
        payload: error.message
    })}
})

module.exports= router;
