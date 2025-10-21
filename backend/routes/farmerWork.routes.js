// farmerWork.Routes.js - Updated
const express = require('express');
const { addWork, getWorks, addBulkWork, updateWork, deleteWork, getWorkById } = require('../controllers/farmerWork.controller');
const farmerWorkRouter = express.Router();

farmerWorkRouter.post("/add", addWork);
farmerWorkRouter.post("/add-bulk", addBulkWork);
farmerWorkRouter.get("/all", getWorks);
farmerWorkRouter.get("/:id", getWorkById);
farmerWorkRouter.put("/update/:id", updateWork);
farmerWorkRouter.delete("/delete/:id", deleteWork);

module.exports = farmerWorkRouter;