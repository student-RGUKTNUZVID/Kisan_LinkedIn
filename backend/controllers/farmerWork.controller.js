const { FarmerWork, zodFarmerWorkSchema } = require("../models/farmerWork.model");

const addWork = async (req, res) => {
  try {
    const validatedData = zodFarmerWorkSchema.parse(req.body);
    const newWork = new FarmerWork(validatedData);
    await newWork.save();
    res.status(201).json({ message: "Work submission added successfully", work: newWork });
  } catch (error) {
    if (error.errors) {
      return res.status(400).json({ message: "Validation Error", errors: error.errors });
    }
    res.status(500).json({ message: "Server Error" });
  }
};

const getWorks = async (req, res) => {
  try {
    const works = await FarmerWork.find();
    res.status(200).json(works);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Get a single work by ID
const getWorkById = async (req, res) => {
  try {
    const work = await FarmerWork.findById(req.params.id);
    if (!work) {
      return res.status(404).json({ message: "Work not found" });
    }
    res.status(200).json(work);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Update a work submission
const updateWork = async (req, res) => {
  try {
    // First validate the request body
    const validatedData = zodFarmerWorkSchema.parse(req.body);

    // Then find and update the work
    const updatedWork = await FarmerWork.findByIdAndUpdate(
      req.params.id,
      validatedData,
      { new: true, runValidators: true }
    );

    if (!updatedWork) {
      return res.status(404).json({ message: "Work not found" });
    }

    res.status(200).json({
      message: "Work updated successfully",
      work: updatedWork
    });
  } catch (error) {
    if (error.errors) {
      return res.status(400).json({ message: "Validation Error", errors: error.errors });
    }
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Delete a work submission
const deleteWork = async (req, res) => {
  try {
    const deletedWork = await FarmerWork.findByIdAndDelete(req.params.id);

    if (!deletedWork) {
      return res.status(404).json({ message: "Work not found" });
    }

    res.status(200).json({
      message: "Work deleted successfully",
      work: deletedWork
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Controller to add multiple work submissions in bulk
const addBulkWork = async (req, res) => {
  try {
    if (!Array.isArray(req.body)) {
      return res.status(400).json({ message: "Invalid data format. Expected an array." });
    }

    // Validate each entry using Zod
    const validatedData = req.body.map((data) => zodFarmerWorkSchema.parse(data));

    // Insert all records at once
    await FarmerWork.insertMany(validatedData);

    res.status(201).json({ message: "Bulk Work Submissions Added Successfully", count: validatedData.length });
  } catch (error) {
    res.status(400).json({ message: "Validation Error", errors: error.errors || error.message });
  }
};

module.exports = {
  addWork,
  getWorks,
  addBulkWork,
  updateWork,
  deleteWork,
  getWorkById
};