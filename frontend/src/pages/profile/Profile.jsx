/*import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { FaCamera, FaEdit } from "react-icons/fa";
import "./profile.css";

const ProfileCreation = () => {
  const { register, handleSubmit, watch } = useForm();
  const [profilePic, setProfilePic] = useState("/profile.jpg");
  const [isEditing, setIsEditing] = useState(false);

  const userType = watch("userType", "Farmer");

  const onSubmit = (data) => {
    console.log("User Data:", data);
    setIsEditing(false);
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfilePic(imageUrl);
    }
  };

  return (
    <div className="profile-container">
      <button
        type="button"
        className="edit-profile-btn"
        onClick={() => setIsEditing(true)}
      >
        <FaEdit /> Edit Profile
      </button>

      <div className="profile-header">
        <div
          className="profile-pic-wrapper"
          onClick={() => document.getElementById("profilePicInput").click()}
        >
          <img src={profilePic} alt="Profile" className="profile-pic" />
          <div className="camera-icon">
            <FaCamera />
          </div>
        </div>
      </div>

      <div className="profile-details">
        <form onSubmit={handleSubmit(onSubmit)}>
          <label>Full Name:</label>
          <input
            type="text"
            {...register("fullName")}
            disabled={!isEditing}
            required
          />

          <label>Mobile Number:</label>
          <input type="tel" {...register("mobile")} disabled required />

          <label>Email:</label>
          <input type="email" {...register("email")} disabled={!isEditing} />

          <label>Location:</label>
          <input
            type="text"
            {...register("village")}
            placeholder="Village"
            disabled={!isEditing}
            required
          />
          <input
            type="text"
            {...register("district")}
            placeholder="District"
            disabled={!isEditing}
            required
          />
          <input
            type="text"
            {...register("state")}
            placeholder="State"
            disabled={!isEditing}
            required
          />

          <label>User Type:</label>
          <select {...register("userType")} disabled={!isEditing} required>
            <option value="Farmer">Farmer</option>
            <option value="Agricultural Expert">Agricultural Expert</option>
            <option value="Job Seeker">Job Seeker</option>
            <option value="Employer">Employer</option>
          </select>
 
          {userType === "Farmer" && (
            <>
              <label>Land Size:</label>
              <input
                type="text"
                {...register("landSize")}
                disabled={!isEditing}
              />
              <label>Crops Grown:</label>
              <input type="text" {...register("crops")} disabled={!isEditing} />
              <label>Farming Experience:</label>
              <input
                type="text"
                {...register("experience")}
                disabled={!isEditing}
              />
            </>
          )}
          {userType === "Buyer" && (
            <>
              <label>Business Type:</label>
              <input
                type="text"
                {...register("businessType")}
                disabled={!isEditing}
              />
              <label>Products Interested In:</label>
              <input
                type="text"
                {...register("products")}
                disabled={!isEditing}
              />
            </>
          )}

          <label>Profile Summary:</label>
          <textarea
            {...register("profileSummary")}
            disabled={!isEditing}
            placeholder="Tell us about yourself..."
          />

          <label>Upload Documents:</label>
          <input type="file" {...register("documents")} disabled={!isEditing} />

          {isEditing && <button type="submit">Save & Continue</button>}
        </form>
      </div>

      <input
        type="file"
        id="profilePicInput"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: "none" }}
      />
    </div>
  );
};

export default ProfileCreation;*/

import React, { useEffect, useState } from "react";
import axios from "axios";

const LocationForm = () => {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);

  const [formData, setFormData] = useState({
    country: "",
    state: "",
    district: "",
  });

  // Fetch countries on load
  useEffect(() => {
    axios
      .get("https://countriesnow.space/api/v0.1/countries/positions")
      .then((res) => {
        setCountries(res.data.data);
      })
      .catch((err) => console.error("Error fetching countries:", err));
  }, []);

  const handleCountryChange = async (e) => {
    const selectedCountry = e.target.value;
    setFormData({ country: selectedCountry, state: "", district: "" });

    try {
      const res = await axios.post(
        "https://countriesnow.space/api/v0.1/countries/states",
        {
          country: selectedCountry,
        }
      );
      setStates(res.data.data.states);
      setDistricts([]);
    } catch (err) {
      console.error("Error fetching states:", err);
    }
  };

  const handleStateChange = async (e) => {
    const selectedState = e.target.value;
    setFormData((prev) => ({ ...prev, state: selectedState, district: "" }));

    try {
      const res = await axios.post(
        "https://countriesnow.space/api/v0.1/countries/state/cities",
        {
          country: formData.country,
          state: selectedState,
        }
      );
      setDistricts(res.data.data);
    } catch (err) {
      console.error("Error fetching districts:", err);
    }
  };

  const handleDistrictChange = (e) => {
    setFormData((prev) => ({ ...prev, district: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    // Do something with formData
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Country:
        <select value={formData.country} onChange={handleCountryChange}>
          <option value="">Select Country</option>
          {countries.map((c, i) => (
            <option key={i} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </label>

      <label>
        State:
        <select
          value={formData.state}
          onChange={handleStateChange}
          disabled={!states.length}
        >
          <option value="">Select State</option>
          {states.map((s, i) => (
            <option key={i} value={s.name}>
              {s.name}
            </option>
          ))}
        </select>
      </label>

      <label>
        District:
        <select
          value={formData.district}
          onChange={handleDistrictChange}
          disabled={!districts.length}
        >
          <option value="">Select District</option>
          {districts.map((d, i) => (
            <option key={i} value={d}>
              {d}
            </option>
          ))}
        </select>
      </label>

      <button type="submit">Submit</button>
    </form>
  );
};

export default LocationForm;
