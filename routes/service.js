const express = require("express");
const router = express.Router();

//import model
const { Service } = require("../models");

//routes
//add new category
router.post("/new", async (req, res) => {
  try {
    const service = req.body;
    await Service.create(service);
    res.status(200).send({
      meassage: "Successfully created",
    });
  } catch (error) {
    res.status(500).send({
      mesage: "An error occured adding new service",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listofservice = await Service.findAll();
    res.status(200).json(listofservice);
  } catch (error) {
    res.status(500).send({
      mesage: "An error occured while retrieving service data",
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
    const updateService = await Service.update (
      {
        name: name,
        tpy: type,
      },
      {where: {id: id} }
    );
    res.status(200).send({
      message: "Succesfully updated",
      data: updatedService,
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured when updating service record. ",
      error,
    });
  }
});
module.exports = router;