const express = require("express");
const router = express.Router();

//import model
const { Member } = require("../models");

//routes
//add new category
router.post("/new", async (req, res) => {
  try {
    //add new category
    console.log(req.body)
    const member = req.body;
    await Member.create(member);
    res.status(200).send({
      meassage: "Successfully created",
    });
  } catch (error) {
    res.status(500).send({
      mesage: "An error occured adding new member",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listofmember = await Member.findAll();
    res.status(200).json(listofmember);
  } catch (error) {
    res.status(500).send({
      mesage: "An error occured while retrieving member data",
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
    const updateMember = await Member.update (
      {
        name: name,
        tpy: type,
      },
      {where: {id: id} }
    );
    res.status(200).send({
      message: "Succesfully updated",
      data: updatedMember,
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured when updating member record. ",
      error,
    });
  }
})
module.exports = router;