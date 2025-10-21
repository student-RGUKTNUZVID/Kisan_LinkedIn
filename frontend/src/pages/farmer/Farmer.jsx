import { useState, useEffect } from "react";
import { z } from "zod";
import { toast, Toaster } from "react-hot-toast";
import axios from "axios";
import "./farmer.css";
import { BACKEND_URL } from "../../../src/config.js";

// Video source mapping based on work type
const workTypeToVideoMap = {
  "Ploughing": "https://res.cloudinary.com/dysrneltr/video/upload/v1744899691/plowing_cddufj.mp4",
  "Harvesting": "https://res.cloudinary.com/dysrneltr/video/upload/v1744900237/harvesting_wfitkl.mp4",
  "Planting": "https://res.cloudinary.com/dysrneltr/video/upload/v1744900155/naatlu_qtoxxu.mp4",
  "Coconut Harvesting": "https://res.cloudinary.com/dysrneltr/video/upload/v1744900303/coconut_cncmsn.mp4",
  "Fertilizing": "https://res.cloudinary.com/dysrneltr/video/upload/v1744900287/fertilizing_elg9hp.mp4",
  "Cotton Picking": "https://res.cloudinary.com/dysrneltr/video/upload/v1744900258/cotton_fyi2si.mp4",
  "Maize": "https://res.cloudinary.com/dysrneltr/video/upload/v1744900218/maize_wl6e9s.mp4",
  "Lemon Picking": "https://res.cloudinary.com/dysrneltr/video/upload/v1744900199/lemon_vbgy40.mp4",
  "Mirchi Picking": "https://res.cloudinary.com/dysrneltr/video/upload/v1744900189/mirchi_szk6nh.mp4",
  "Mango Picking": "https://res.cloudinary.com/dysrneltr/video/upload/v1744900170/mango_z5klhz.mp4",
  "Seeds": "https://res.cloudinary.com/dysrneltr/video/upload/v1744900121/seeds_d5jkdl.mp4",
  "Sugarcane Cutting": "https://res.cloudinary.com/dysrneltr/video/upload/v1744900114/sugarcane_tfuccz.mp4",
  "Weeding": "https://res.cloudinary.com/dysrneltr/video/upload/v1744900079/weed_djpjtd.mp4",
  "Vegetable Picking": "https://res.cloudinary.com/dysrneltr/video/upload/v1744900067/vegetables_h19wq2.mp4",
  // Default video for other work types
  "default": "https://res.cloudinary.com/dysrneltr/video/upload/v1744899691/plowing_cddufj.mp4"
};

// Updated schema with more specific validations
const zodFarmerWorkSchema = z.object({
  farmerName: z
    .string()
    .min(3, "Farmer name must be at least 3 characters")
    .regex(/^[a-zA-Z\s]+$/, "Farmer name must contain only letters and spaces"),
  farmerContact: z
    .string()
    .regex(/^\d{10}$/, "Contact must be exactly 10 digits"),
  workType: z.string().min(1, "Please select a work type"),
  duration: z
    .string()
    .min(1, "Duration is required")
    .regex(/^[a-zA-Z0-9\s]+$/, "Duration must be alphanumeric"),
  dailyWage: z
    .string()
    .regex(/^\d+$/, "Daily wage must contain only numbers"),
  workersRequired: z
    .string()
    .regex(/^\d+$/, "Workers required must be a number")
    .transform((val) => parseInt(val, 10))
    .refine((val) => val >= 1, "At least 1 worker required"),
  location: z.string().min(1, "Location is required"),
  deadline: z.string().min(1, "Deadline is required"),
  videoSrc: z.string().optional(),
});

const FarmerWorkSubmission = () => {
  const [formData, setFormData] = useState({
    farmerName: "",
    farmerContact: "",
    workType: "",
    duration: "",
    dailyWage: "",
    workersRequired: "",
    location: "",
    deadline: "",
    videoSrc: ""
  });

  const [errors, setErrors] = useState({});
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [locationData, setLocationData] = useState({
    state: "",
    district: "",
  });

  // Fetch Indian states on component mount
  useEffect(() => {
    axios
      .post("https://countriesnow.space/api/v0.1/countries/states", {
        country: "India",
      })
      .then((res) => {
        if (res.data && res.data.data.states) {
          setStates(res.data.data.states);
        }
      })
      .catch((err) => {
        console.error("Error fetching Indian states:", err);
        toast.error("Failed to load states. Please refresh the page.");
      });
  }, []);

  // Input validation handlers
  const validateFarmerName = (value) => {
    return /^[a-zA-Z\s]+$/.test(value) || value === "";
  };

  const validateFarmerContact = (value) => {
    return /^\d*$/.test(value) || value === "";
  };

  const validateDailyWage = (value) => {
    return /^\d*$/.test(value) || value === "";
  };

  const validateWorkersRequired = (value) => {
    return /^\d*$/.test(value) || value === "";
  };

  const validateDuration = (value) => {
    return /^[a-zA-Z0-9\s]*$/.test(value) || value === "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Input-specific validations to prevent invalid characters
    switch (name) {
      case "farmerName":
        if (!validateFarmerName(value)) return;
        break;
      case "farmerContact":
        if (!validateFarmerContact(value)) return;
        break;
      case "dailyWage":
        if (!validateDailyWage(value)) return;
        break;
      case "workersRequired":
        if (!validateWorkersRequired(value)) return;
        break;
      case "duration":
        if (!validateDuration(value)) return;
        break;
      default:
        break;
    }

    // If workType changes, update videoSrc based on the selected work type
    if (name === "workType") {
      const videoSrc = workTypeToVideoMap[value] || workTypeToVideoMap.default;
      setFormData(prev => ({
        ...prev,
        [name]: value,
        videoSrc: videoSrc
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleStateChange = async (e) => {
    const state = e.target.value;
    setLocationData({ state, district: "" });
    setFormData((prev) => ({ ...prev, location: "" }));
    setDistricts([]);

    try {
      const res = await axios.post(
        "https://countriesnow.space/api/v0.1/countries/state/cities",
        {
          country: "India",
          state,
        }
      );
      if (res.data && res.data.data) {
        setDistricts(res.data.data);
      }
    } catch (err) {
      console.error("Error fetching districts:", err);
      toast.error("Failed to load districts. Please try again.");
    }
  };

  const handleDistrictChange = (e) => {
    const district = e.target.value;
    const updatedLocation = {
      ...locationData,
      district,
    };
    setLocationData(updatedLocation);
    setFormData((prev) => ({
      ...prev,
      location: `${district}, ${updatedLocation.state}, India`,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = zodFarmerWorkSchema.safeParse(formData);
    if (!validation.success) {
      const errorMap = validation.error.format();
      setErrors(errorMap);
      toast.error("Please correct the errors in the form");
      return;
    }
    setErrors({});
    try {
      // Make a copy of the form data to avoid modifying state directly
      const submissionData = { ...formData };
      submissionData.workersRequired = parseInt(submissionData.workersRequired, 10);

      // Ensure videoSrc is set correctly based on work type
      if (!submissionData.videoSrc && submissionData.workType) {
        submissionData.videoSrc = workTypeToVideoMap[submissionData.workType] || workTypeToVideoMap.default;
      }

      const response = await axios.post(
        `${BACKEND_URL}/api/farmerWork/add`,
        submissionData
      );
      console.log(response);
      toast.success("Work submitted successfully!");
      setFormData({
        farmerName: "",
        farmerContact: "",
        workType: "",
        duration: "",
        dailyWage: "",
        workersRequired: "",
        location: "",
        deadline: "",
        videoSrc: ""
      });
      setLocationData({
        state: "",
        district: "",
      });
    } catch (error) {
      console.log(error);
      toast.error("Failed to submit work. Please try again.");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        padding: "50px 0px",
        background: "url('/img3.png') no-repeat center center/cover",
      }}
    >
      {/* Add Toaster component for toast notifications */}
      <Toaster position="top-center" reverseOrder={false} />

      <div className="form-card">
        <h2 className="form-title">Farmer Work Submission</h2>
        <form onSubmit={handleSubmit} className="form">
          <input
            type="text"
            name="farmerName"
            placeholder="Farmer Name (letters only)"
            value={formData.farmerName}
            onChange={handleChange}
            className="form-input"
          />
          {errors.farmerName && (
            <p className="error-text">{errors.farmerName?._errors?.[0]}</p>
          )}

          <input
            type="text"
            name="farmerContact"
            placeholder="Farmer Contact (10 digits)"
            value={formData.farmerContact}
            onChange={handleChange}
            maxLength={10}
            className="form-input"
          />
          {errors.farmerContact && (
            <p className="error-text">{errors.farmerContact?._errors?.[0]}</p>
          )}

          <select
            name="workType"
            value={formData.workType}
            onChange={handleChange}
            className="form-input"
          >
            <option value="">Select Work Type</option>
            {[
              "Ploughing",
              "Harvesting",
              "Planting",
              "Sowing",
              "Fertilizing",
              "Weeding",
              "Pesticide Spraying",
              "Vegetable Picking",
              "Threshing",
              "Rice Transplanting",
              "Cotton Picking",
              "Mirchi Picking",
              "Coconut Harvesting",
              "Mango Picking",
              "Sugarcane Cutting",
              "Maize",
              "Lemon Picking",
              "Seeds"
            ].map((work) => (
              <option key={work} value={work}>
                {work}
              </option>
            ))}
          </select>
          {errors.workType && (
            <p className="error-text">{errors.workType?._errors?.[0]}</p>
          )}

          {/* Preview video if work type is selected */}
          {formData.videoSrc && (
            <div className="video-preview">
              <p>Associated Video Preview:</p>
              <video
                width="100%"
                height="150"
                controls
                muted
                preload="metadata"
              >
                <source src={formData.videoSrc} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          )}

          <input
            type="text"
            name="duration"
            placeholder="Duration (alphanumeric)"
            value={formData.duration}
            onChange={handleChange}
            className="form-input"
          />
          {errors.duration && (
            <p className="error-text">{errors.duration?._errors?.[0]}</p>
          )}

          <input
            type="text"
            name="dailyWage"
            placeholder="Daily Wage (numbers only)"
            value={formData.dailyWage}
            onChange={handleChange}
            className="form-input"
          />
          {errors.dailyWage && (
            <p className="error-text">{errors.dailyWage?._errors?.[0]}</p>
          )}

          <input
            type="text"
            name="workersRequired"
            placeholder="Workers Required (numbers only)"
            value={formData.workersRequired}
            onChange={handleChange}
            className="form-input"
          />
          {errors.workersRequired && (
            <p className="error-text">{errors.workersRequired?._errors?.[0]}</p>
          )}

          {/* Location selection with API */}
          <select
            value={locationData.state}
            onChange={handleStateChange}
            className="form-input"
          >
            <option value="">Select State</option>
            {states.map((s, i) => (
              <option key={i} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>

          <select
            value={locationData.district}
            onChange={handleDistrictChange}
            disabled={!districts.length}
            className="form-input"
          >
            <option value="">Select Town</option>
            {districts.map((d, i) => (
              <option key={i} value={d}>
                {d}
              </option>
            ))}
          </select>
          {errors.location && (
            <p className="error-text">{errors.location?._errors?.[0]}</p>
          )}

          {/* Deadline field */}
          <label htmlFor="deadline" className="form-label">
            Deadline to apply for this work
          </label>
          <input
            type="date"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
            className="form-input"
          />
          {errors.deadline && (
            <p className="error-text">{errors.deadline?._errors?.[0]}</p>
          )}

          <button type="submit" className="form-button">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default FarmerWorkSubmission;