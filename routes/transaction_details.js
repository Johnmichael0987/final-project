const express = require("express");
const router = express.Router();

//import model
const { Transaction_details } = require("../models");

//routes
//add new category
router.post("/new", async (req, res) => {
  try {
    const transaction_details = req.body;
    await Transaction_details.create(transaction_details);
    res.status(200).send({
      meassage: "Successfully created",
    });
  } catch (error) {
    res.status(500).send({
      mesage: "An error occured adding new transaction_detials",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listoftransaction_details = await Transaction_details.findAll();
    res.status(200).json(listoftransaction_details);
  } catch (error) {
    res.status(500).send({
      mesage: "An error occured while retrieving transaction_details data",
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
    const updateTransaction_details= await Transaction_details.update (
      {
        name: name,
        tpy: type,
      },
      {where: {id: id} }
    );
    res.status(200).send({
      message: "Succesfully updated",
      data: updatedTransaction_details,
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured when updating transaction_details record. ",
      error,
    });
  }
});
module.exports= router;
