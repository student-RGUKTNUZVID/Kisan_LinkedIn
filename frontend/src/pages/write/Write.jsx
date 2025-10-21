import { useState } from "react";
import "./write.css";
function WorkForm() {
  // State to store form values
  const [formData, setFormData] = useState({
    crop: "",
    workType: "",
    location: "",
    workers: "",
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted successfully!");
    console.log("Form Data:", formData);
  };

  // Handle reset
  const handleReset = () => {
    setFormData({ crop: "", workType: "", location: "", workers: "" });
  };

  return (
    <div className="work-form">
      <h2>Post Work</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Select Crop:
          <select
            name="crop"
            value={formData.crop}
            onChange={handleChange}
            required
          >
            <option value="">Select</option>
            <option value="wheat">Wheat</option>
            <option value="rice">Rice</option>
          </select>
        </label>

        <label>
          Select Work Type:
          <select
            name="workType"
            value={formData.workType}
            onChange={handleChange}
            required
          >
            <option value="">Select</option>
            <option value="planting">Planting</option>
            <option value="harvesting">Harvesting</option>
          </select>
        </label>

        <label>
          Select Location:
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Number of Workers Required:
          <input
            type="number"
            name="workers"
            value={formData.workers}
            onChange={handleChange}
            required
          />
        </label>

        <div className="button-group">
          <button type="submit">Submit</button>
          <button type="button" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}

export default WorkForm;
