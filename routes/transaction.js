const express = require("express");
const router = express.Router();

//import model
const { Transaction } = require("../models");

//routes
//add new category
router.post("/new", async (req, res) => {
  try {
    const transaction = req.body;
    await Transaction.create(transaction);
    res.status(200).send({
      meassage: "Successfully created",
    });
  } catch (error) {
    res.status(500).send({
      mesage: "An error occured adding new transaction",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listoftransaction = await Transaction.findAll();
    res.status(200).json(listoftransaction);
  } catch (error) {
    res.status(500).send({
      mesage: "An error occured while retrieving transaction data",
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
    const updateTransaction = await  Transaction.update (
      {
        name: name,
        tpy: type,
      },
      {where: {id: id} }
    );
    res.status(200).send({
      message: "Succesfully updated",
      data: updatedTransaction,
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured when updating transaction record. ",
      error,
    });
  }
});
module.exports = router;