const { z } = require("zod");
const mongoose = require("mongoose");

const farmerWorkSchema = new mongoose.Schema({
  farmerName: { type: String, required: true },
  farmerContact: { type: String, required: true },
  workType: { type: String, required: true },
  duration: { type: String, required: true },
  dailyWage: { type: String, required: true },
  workersRequired: { type: Number, required: true },
  location: { type: String, required: true },
  videoSrc:{type:String}
});


 const zodFarmerWorkSchema = z.object({
  farmerName: z.string().min(3, "Farmer name must be at least 3 characters"),
  farmerContact: z.string().min(10, "Contact must be at least 10 digits"),
  workType: z.string(),
  duration: z.string(),
  dailyWage: z.string(),
  workersRequired: z.number().min(1, "At least 1 worker required"),
  location: z.string(),
  videoSrc:z.string().optional()
});



 const FarmerWork = mongoose.model("FarmerWork", farmerWorkSchema);
module.exports={FarmerWork,zodFarmerWorkSchema}