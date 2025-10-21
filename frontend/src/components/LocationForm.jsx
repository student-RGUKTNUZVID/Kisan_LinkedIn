// src/components/LocationForm.jsx

import React, { useEffect, useState } from "react";
import axios from "axios";

const LocationForm = ({ onLocationChange }) => {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [formData, setFormData] = useState({
    country: "",
    state: "",
    district: "",
  });

  useEffect(() => {
    axios
      .get("https://countriesnow.space/api/v0.1/countries/positions")
      .then((res) => setCountries(res.data.data))
      .catch((err) => console.error("Error fetching countries:", err));
  }, []);

  const handleCountryChange = async (e) => {
    const country = e.target.value;
    setFormData({ country, state: "", district: "" });
    onLocationChange({ country, state: "", district: "" });

    try {
      const res = await axios.post(
        "https://countriesnow.space/api/v0.1/countries/states",
        { country }
      );
      setStates(res.data.data.states);
      setDistricts([]);
    } catch (err) {
      console.error("Error fetching states:", err);
    }
  };

  const handleStateChange = async (e) => {
    const state = e.target.value;
    setFormData((prev) => ({ ...prev, state, district: "" }));
    onLocationChange({ ...formData, state, district: "" });

    try {
      const res = await axios.post(
        "https://countriesnow.space/api/v0.1/countries/state/cities",
        { country: formData.country, state }
      );
      setDistricts(res.data.data);
    } catch (err) {
      console.error("Error fetching districts:", err);
    }
  };

  const handleDistrictChange = (e) => {
    const district = e.target.value;
    const updatedData = { ...formData, district };
    setFormData(updatedData);
    onLocationChange(updatedData);
  };

  return (
    <div>
      <label>
        Country:
        <select
          value={formData.country}
          onChange={handleCountryChange}
          required
        >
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
          required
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
          required
        >
          <option value="">Select District</option>
          {districts.map((d, i) => (
            <option key={i} value={d}>
              {d}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
};

export default LocationForm;
