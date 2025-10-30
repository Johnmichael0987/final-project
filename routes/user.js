const express = require("express");
const router = express.Router();

//import model
const { User } = require("../models");

//routes
//add new category
router.post("/new", async (req, res) => {
  try {
    const user = req.body;
    await User.create(user);
    res.status(200).send({
      meassage: "Successfully created",
    });
  } catch (error) {
    res.status(500).send({
      mesage: "An error occured adding new user",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listofuser = await User.findAll();
    res.status(200).json(listofuser);
  } catch (error) {
    res.status(500).send({
      mesage: "An error occured while retrieving user data",
      error,
    });
  }
});
router.put("/:id", async (req, res) =>{
  try {
    //get the id
    const id = req.params.id;
    const { name, type } = req.dody;
    //update to the db
    const updateUser = await User.update (
      {
        name: name,
        tpy: type,
      },
      {where: {id: id} }
    );
    res.status(200).send({
      message: "Succesfully updated",
      data: updatedUser,
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured when updating user record. ",
      error,
    });
  }
});
module.exports = router;

























