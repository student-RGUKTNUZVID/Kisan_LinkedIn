import axios from "axios";
import React, { useRef, useEffect, useState } from "react";
import "./worker.css";
import { BACKEND_URL } from "../../../src/config.js";

// Fallback video mapping - in case the videoSrc is not present in the work data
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
  "Pesticide Spraying": "https://res.cloudinary.com/dysrneltr/video/upload/v1744947682/Pesticiding_xlbbpa.mp4",
  // Default video for other work types
  "default": "https://res.cloudinary.com/dysrneltr/video/upload/v1744899691/plowing_cddufj.mp4"
};

// Work Types for dropdown
const workTypes = [
  "Ploughing",
  "Harvesting",
  "Planting",
  "Coconut Harvesting",
  "Fertilizing",
  "Cotton Picking",
  "Maize",
  "Lemon Picking",
  "Mirchi Picking",
  "Mango Picking",
  "Seeds",
  "Sugarcane Cutting",
  "Weeding",
  "Vegetable Picking",
  "Pesticide Spraying",
  "Other"
];

export default function WorkerPage() {
  const [workListings, setWorkListings] = useState([]);
  const [filteredListings, setFilteredListings] = useState([]);
  const [selectedWork, setSelectedWork] = useState(null);
  const [loading, setLoading] = useState(true);
  const [districtsLoading, setDistrictsLoading] = useState(false);
  const [expiredCount, setExpiredCount] = useState(0);
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [locationData, setLocationData] = useState({
    state: "",
    district: "",
  });
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [statusMessage, setStatusMessage] = useState({ text: "", type: "" });
  const [showStatusMessage, setShowStatusMessage] = useState(false);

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
      });
  }, []);

  // Fetch work listings
  const fetchWorkListings = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${BACKEND_URL}/api/farmerWork/all`);
      const currentDate = new Date();

      // Process listings and filter out expired ones
      const processedListings = response.data
        .map(work => {
          // Ensure all listings have a valid videoSrc
          return {
            ...work,
            videoSrc: workTypeToVideoMap[work.workType] || workTypeToVideoMap.default
          };
        })
        .filter(work => {
          // Filter out expired listings
          if (!work.deadline) {
            return true; // Keep listings without deadline
          }

          const deadlineDate = new Date(work.deadline);
          const isNotExpired = deadlineDate >= currentDate;

          // If expired, also delete from backend
          if (!isNotExpired) {
            // Attempt to delete the expired listing
            deleteExpiredListing(work._id);
          }

          return isNotExpired;
        });

      const expiredListings = response.data.length - processedListings.length;
      setExpiredCount(expiredListings);
      setWorkListings(processedListings);
      setFilteredListings(processedListings); // Initialize filtered listings with all listings
    } catch (error) {
      console.error("Error fetching work listings:", error);
      showMessage("Failed to load work listings", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkListings();

    // Set up a daily check for expired listings (runs once a day)
    const dailyCheck = setTimeout(() => {
      // Re-fetch and filter listings
      fetchWorkListings();
    }, 24 * 60 * 60 * 1000); // 24 hours

    return () => clearTimeout(dailyCheck);
  }, []);

  // Function to display status messages
  const showMessage = (text, type) => {
    setStatusMessage({ text, type });
    setShowStatusMessage(true);
    setTimeout(() => setShowStatusMessage(false), 3000);
  };

  // Function to delete expired listing from backend
  const deleteExpiredListing = async (workId) => {
    try {
      await axios.delete(`${BACKEND_URL}/api/farmerWork/delete/${workId}`);
      console.log(`Deleted expired work listing: ${workId}`);
    } catch (error) {
      console.error(`Failed to delete expired listing ${workId}:`, error);
    }
  };

  // Function to calculate days remaining until deadline
  const getDaysRemaining = (deadline) => {
    if (!deadline) return null;

    const today = new Date();
    const deadlineDate = new Date(deadline);
    const timeDiff = deadlineDate.getTime() - today.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));

    return daysDiff;
  };

  // Handle state change
  const handleStateChange = async (e) => {
    const state = e.target.value;
    setLocationData({ state, district: "" });
    setDistricts([]);

    if (state) {
      setDistrictsLoading(true);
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
        showMessage("Failed to load towns for the selected state", "error");
      } finally {
        setDistrictsLoading(false);
      }

      // Filter listings based on selected state
      const filtered = workListings.filter(work => {
        // Check if the work location contains the selected state
        return work.location && work.location.includes(state);
      });
      setFilteredListings(filtered);
    } else {
      // If no state selected, show all listings
      setFilteredListings(workListings);
    }
  };

  // Handle district change
  const handleDistrictChange = (e) => {
    const district = e.target.value;
    setLocationData(prev => ({ ...prev, district }));

    // If district is selected, filter by both state and district
    if (district) {
      const filtered = workListings.filter(work => {
        return work.location &&
               work.location.includes(locationData.state) &&
               work.location.includes(district);
      });
      setFilteredListings(filtered);
    } else {
      // If district is cleared but state is still selected, filter by state only
      if (locationData.state) {
        const filtered = workListings.filter(work => {
          return work.location && work.location.includes(locationData.state);
        });
        setFilteredListings(filtered);
      } else {
        // If both state and district are cleared, show all listings
        setFilteredListings(workListings);
      }
    }
  };

  // Handle edit work listing
  const handleEdit = (work) => {
    setEditData({
      ...work,
      deadline: work.deadline ? new Date(work.deadline).toISOString().split('T')[0] : ''
    });
    setEditMode(true);
  };

  // Handle saving edited work
  const handleSaveEdit = async (e) => {
    e.preventDefault();

    try {
      // Format the data properly
      const formattedData = {
        ...editData,
        workersRequired: Number(editData.workersRequired)
      };

      // Send update request
      await axios.put(`${BACKEND_URL}/api/farmerWork/update/${editData._id}`, formattedData);

      // Refresh the listings
      await fetchWorkListings();

      // Close edit mode
      setEditMode(false);
      setEditData(null);

      showMessage("Work listing updated successfully", "success");
    } catch (error) {
      console.error("Error updating work:", error);
      showMessage("Failed to update work listing", "error");
    }
  };

  // Handle delete click
  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  // Handle confirm delete
  const handleConfirmDelete = async () => {
    try {
      // Send delete request
      await axios.delete(`${BACKEND_URL}/api/farmerWork/delete/${deleteId}`);

      // Refresh the listings
      await fetchWorkListings();

      // Close delete modal
      setShowDeleteModal(false);
      setDeleteId(null);

      showMessage("Work listing deleted successfully", "success");
    } catch (error) {
      console.error("Error deleting work:", error);
      showMessage("Failed to delete work listing", "error");
    }
  };

  return (
    <div className={`worker-page ${(selectedWork || editMode || showDeleteModal) ? "blur-background" : ""}`}>
      {/* Status message */}
      {showStatusMessage && (
        <div className={`status-message ${statusMessage.type}`}>
          {statusMessage.text}
        </div>
      )}

      {/* Location filters */}
      <div className="location-filters">
        <h2 className="filter-heading">Find Agricultural Work</h2>
        <div className="location-dropdown">
          <div className="select-group">
            <label htmlFor="state">State:</label>
            <select
              id="state"
              value={locationData.state}
              onChange={handleStateChange}
            >
              <option value="">Select State</option>
              {states.map((state, index) => (
                <option key={index} value={state.name}>
                  {state.name}
                </option>
              ))}
            </select>
          </div>

          <div className="select-group">
            <label htmlFor="district">Town:</label>
            <div className="district-container">
              <select
                id="district"
                value={locationData.district}
                onChange={handleDistrictChange}
                disabled={!locationData.state || districtsLoading}
              >
                <option value="">Select Town</option>
                {districts.map((district, index) => (
                  <option key={index} value={district}>
                    {district}
                  </option>
                ))}
              </select>
              {districtsLoading && <div className="district-loader"></div>}
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loader-container">
          <div className="loader"></div>
          <p>Loading work listings...</p>
        </div>
      ) : (
        <>
          {expiredCount > 0 && (
            <div className="notification">
              <i className="notification-icon fa-solid fa-clock"></i>
              {expiredCount} expired job listing{expiredCount > 1 ? 's' : ''} removed.
            </div>
          )}

          {filteredListings.length === 0 ? (
            <div className="no-listings">
              <div className="no-listings-icon">📋</div>
              <h2>No work listings available{locationData.district ? ` in ${locationData.district}` : locationData.state ? ` in ${locationData.state}` : ''}</h2>
              <p>Check back later for new opportunities{locationData.district || locationData.state ? ' or try a different location' : ''}</p>
            </div>
          ) : (
            <div className="work-grid">
              {filteredListings.map((work) => {
                const daysRemaining = getDaysRemaining(work.deadline);
                const videoSrc = workTypeToVideoMap[work.workType] || workTypeToVideoMap.default;

                return (
                  <div key={work._id} className="work-card">
                    <VideoComponent src={videoSrc} />

                    <div className="work-card-actions">
                      <button
                        className="edit-button"
                        title="Edit this listing"
                        onClick={() => handleEdit(work)}
                      >
                        <i className="fa-solid fa-pencil"></i>
                      </button>

                      <button
                        className="delete-button"
                        title="Delete this listing"
                        onClick={() => handleDeleteClick(work._id)}
                      >
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </div>

                    <div className="work-content">
                      <h2>{work.workType}</h2>

                      <div className="work-details">
                        <div className="detail-item">
                          <i className="fa-solid fa-users"></i>
                          <span>Workers: {work.workersRequired}</span>
                        </div>

                        <div className="detail-item">
                          <i className="fa-solid fa-calendar-days"></i>
                          <span>Duration: {work.duration}</span>
                        </div>

                        <div className="detail-item">
                          <i className="fa-solid fa-indian-rupee-sign"></i>
                          <span>Wage: {work.dailyWage}</span>
                        </div>

                        <div className="detail-item location-item">
                          <i className="fa-solid fa-location-dot"></i>
                          <span>Location: {work.location}</span>
                        </div>
                      </div>

                      {work.deadline && (
                        <div className="deadline-info">
                          <div className="deadline-date">
                            <i className="fa-solid fa-hourglass-end"></i>
                            <span>Apply before: {new Date(work.deadline).toLocaleDateString()}</span>
                          </div>

                          {daysRemaining !== null && (
                            <div className={`days-remaining ${daysRemaining <= 3 ? 'urgent' : ''}`}>
                              {daysRemaining === 0 ? 'Last day to apply!' :
                               daysRemaining < 0 ? 'Expired' :
                               `${daysRemaining} day${daysRemaining !== 1 ? 's' : ''} remaining`}
                            </div>
                          )}
                        </div>
                      )}

                      <button
                        className="apply-button"
                        onClick={() => setSelectedWork(work)}
                      >
                        Apply Now
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* Contact Modal */}
      {selectedWork && (
        <div className="modal-overlay">
          <div className="contact-modal">
            <span className="close-icon" onClick={() => setSelectedWork(null)}>
              <i className="fa-solid fa-xmark"></i>
            </span>
            <div className="contact-header">
              <h2>{selectedWork.workType} Work</h2>
              <div className="contact-badge">
                <i className="fa-solid fa-handshake"></i> Contact Information
              </div>
            </div>

            <div className="contact-details bc-parent">
              <div className="contact-item bc-item">
                <i className="fa-solid fa-user-tie"></i>
                <div>
                  <label>Farmer Name</label>
                  <p>{selectedWork.farmerName}</p>
                </div>
              </div>

              <div className="contact-item bc-item">
                <i className="fa-solid fa-phone"></i>
                <div>
                  <label>Contact Number</label>
                  <p>{selectedWork.farmerContact}</p>
                </div>
              </div>

              <div className="contact-item bc-item">
                <i className="fa-solid fa-map-marker-alt"></i>
                <div>
                  <label>Location</label>
                  <p>{selectedWork.location}</p>
                </div>
              </div>

              {selectedWork.deadline && (
                <div className="contact-item">
                  <i className="fa-solid fa-calendar-check"></i>
                  <div>
                    <label>Apply Before</label>
                    <p>{new Date(selectedWork.deadline).toLocaleDateString()}</p>
                  </div>
                </div>
              )}
            </div>

            <a href={`tel:${selectedWork.farmerContact}`} className="call-button">
              <i className="call-icon fa-solid fa-phone-volume"></i> Call Now
            </a>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editMode && editData && (
        <div className="modal-overlay">
          <div className="edit-modal">
            <span className="close-icon" onClick={() => setEditMode(false)}>
              <i className="fa-solid fa-xmark"></i>
            </span>

            <h2>Edit Work Listing</h2>

            <form onSubmit={handleSaveEdit}>
              <div className="form-group">
                <label>Farmer Name</label>
                <input
                  type="text"
                  value={editData.farmerName}
                  onChange={(e) => setEditData({...editData, farmerName: e.target.value})}
                  required
                  minLength={3}
                />
              </div>

              <div className="form-group">
                <label>Contact</label>
                <input
                  type="text"
                  value={editData.farmerContact}
                  onChange={(e) => setEditData({...editData, farmerContact: e.target.value})}
                  required
                  minLength={10}
                />
              </div>

              <div className="form-group">
                <label>Work Type</label>
                <select
                  value={editData.workType}
                  onChange={(e) => setEditData({...editData, workType: e.target.value})}
                  required
                >
                  {workTypes.map((type, index) => (
                    <option key={index} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Duration</label>
                  <input
                    type="text"
                    value={editData.duration}
                    onChange={(e) => setEditData({...editData, duration: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Daily Wage</label>
                  <input
                    type="text"
                    value={editData.dailyWage}
                    onChange={(e) => setEditData({...editData, dailyWage: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Workers Required</label>
                  <input
                    type="number"
                    value={editData.workersRequired}
                    onChange={(e) => setEditData({...editData, workersRequired: e.target.value})}
                    required
                    min={1}
                  />
                </div>

                <div className="form-group">
                  <label>Deadline (Optional)</label>
                  <input
                    type="date"
                    value={editData.deadline || ''}
                    onChange={(e) => setEditData({...editData, deadline: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  value={editData.location}
                  onChange={(e) => setEditData({...editData, location: e.target.value})}
                  required
                />
              </div>

              <div className="form-actions">
                <button type="button" className="cancel-button" onClick={() => setEditMode(false)}>
                  Cancel
                </button>
                <button type="submit" className="save-button">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="delete-modal">
            <h2>Confirm Deletion</h2>
            <p>Are you sure you want to delete this work listing? This action cannot be undone.</p>

            <div className="delete-actions">
              <button className="cancel-button" onClick={() => setShowDeleteModal(false)}>
                Cancel
              </button>
              <button className="confirm-delete-button" onClick={handleConfirmDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const VideoComponent = ({ src }) => {
  const videoRef = useRef(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Reset error state when src changes
    setError(false);
  }, [src]);

  const handleMouseOver = () => {
    if (videoRef.current && !error) {
      videoRef.current.muted = true;
      videoRef.current
        .play()
        .catch((error) => {
          console.log("Autoplay prevented:", error);
          setError(true);
        });
    }
  };

  const handleMouseOut = () => {
    if (videoRef.current && !error) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const handleError = () => {
    console.error("Video error occurred");
    setError(true);
  };

  return (
    <div className="video-container">
      {error ? (
        <div className="video-error">Video unavailable</div>
      ) : (
        <video
          ref={videoRef}
          className="work-video"
          muted
          preload="metadata"
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
          onError={handleError}
        >
          <source src={src} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )}
    </div>
  );
};