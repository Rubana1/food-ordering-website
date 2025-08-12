import React, { useState } from "react";
import axios from "axios";
import './RecommendationForm.css'; 

function Recommendations({ setResults }) {
  const [formData, setFormData] = useState({
    height: "",
    weight: "",
    age: "",
    gender: "male",
    activity_level: "sedentary", // Correct key
    allergies: "",
    dietary_preference: "non-vegetarian",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formattedData = {
      ...formData,
      allergies: formData.allergies
        ? formData.allergies.split(",").map((item) => item.trim())
        : [], // Convert comma-separated string to list
    };
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/predict-demographic/",
        formattedData
      );
      setResults(response.data.output || []);
    } catch (error) {
      console.error("Error fetching recommendations", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="recommendation-form">
  <h2 className="form-title">Food Recommendation Form</h2>
  <div className="form-group">
    <label className="form-label">Height (cm):</label>
    <input
      type="number"
      name="height"
      value={formData.height}
      onChange={handleChange}
      className="form-input"
    />
  </div>
  <div className="form-group">
    <label className="form-label">Weight (kg):</label>
    <input
      type="number"
      name="weight"
      value={formData.weight}
      onChange={handleChange}
      className="form-input"
    />
  </div>
  <div className="form-group">
    <label className="form-label">Age (years):</label>
    <input
      type="number"
      name="age"
      value={formData.age}
      onChange={handleChange}
      className="form-input"
    />
  </div>
  <div className="form-group">
    <label className="form-label">Gender:</label>
    <select
      name="gender"
      value={formData.gender}
      onChange={handleChange}
      className="form-select"
    >
      <option value="male">Male</option>
      <option value="female">Female</option>
      <option value="other">Other</option>
    </select>
  </div>
  <div className="form-group">
    <label className="form-label">Physical Activity Level:</label>
    <select
      name="activity_level"
      value={formData.activity_level}
      onChange={handleChange}
      className="form-select"
    >
      <option value="sedentary">Sedentary</option>
      <option value="lightly active">Lightly Active</option>
      <option value="moderately active">Moderately Active</option>
      <option value="very active">Very Active</option>
    </select>
  </div>
  <div className="form-group">
    <label className="form-label">Allergies (comma-separated):</label>
    <input
      type="text"
      name="allergies"
      value={formData.allergies}
      onChange={handleChange}
      className="form-input"
    />
  </div>
  <div className="form-group">
    <label className="form-label">Dietary Preference:</label>
    <select
      name="dietary_preference"
      value={formData.dietary_preference}
      onChange={handleChange}
      className="form-select"
    >
      <option value="non-vegetarian">Non-Vegetarian</option>
      <option value="vegetarian">Vegetarian</option>
    </select>
  </div>
  <button type="submit" className="form-button">
    Get Recommendations
  </button>
</form>
  );
}

export default Recommendations;

