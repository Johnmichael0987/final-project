const express = require("express");
const router = express.Router();

//import model
const { Payment } = require("../models");

//routes
//add new category
router.post("/new", async (req, res) => {
  try {
    //add new category
    console.log(req.body)
    const payment = req.body;
    await Payment.create(payment);
    res.status(200).send({
      meassage: "Successfully created",
    });
  } catch (error) {
    res.status(500).send({
      mesage: "An error occured adding new payment",
      error,
    });
  }
});
  //get all categories
router.get("/", async (req, res) => {
  try {  
    const listofpayment = await Payment.findAll();
    res.status(200).json(listofpayment);
  } catch (error) {
    res.status(500).send({
      mesage: "An error occured while retrieving payment data",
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
    const updatePayment = await Payment.update (
      {
        name: name,
        tpy: type,
      },
      {where: {id: id} }
    );
    res.status(200).send({
      message: "Succesfully updated",
      data: updatedPayment,
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured when updating payment record.",
      error,
    });
  }
});
//delete payment
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const delPayment = await Payment.destroy({
      where: { id: id},
    });
    res.status(200).send({
      message: "Delete Succesfully",
      Payment: delPayment,
    });
  } catch (error) {
    res.status(500).send ({
      message: "An error occured while deleting payment data",
      error,
    });
  }
});
module.exports = router;