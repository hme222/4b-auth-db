const express = require("express");
const router = express.Router();

const { createUser } = require("../controller/user-controller");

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

module.exports= router;
