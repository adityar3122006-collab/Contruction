import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ContactEnquiries.css";

const ContactEnquiries = () => {
  const navigate = useNavigate();

  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost/vsk-backend/get_enquiries.php", {
      method: "GET",
      credentials: "include",
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setEnquiries(data.enquiries);
        } else {
          setError(data.message || "Unable to load enquiries.");
        }
      })
      .catch(() => setError("Something went wrong while loading enquiries."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="contact-enquiries-page">
      <div className="enquiries-header">
        <div>
          <h1>Contact Enquiries</h1>
          <p>View all messages submitted through your website.</p>
        </div>

        <button onClick={() => navigate("/admin/dashboard")}>
          Back to Dashboard
        </button>
      </div>

      {loading ? (
        <p>Loading enquiries...</p>
      ) : error ? (
        <p className="enquiries-error">{error}</p>
      ) : enquiries.length === 0 ? (
        <p>No enquiries found.</p>
      ) : (
        <div className="enquiries-table-wrapper">
          <table className="enquiries-table">
            <thead>
              <tr>
                <th>No.</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Service</th>
                <th>Subject</th>
                <th>Date</th>
                <th>Message</th>
              </tr>
            </thead>

            <tbody>
              {enquiries.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.full_name}</td>
                  <td>{item.email}</td>
                  <td>{item.phone}</td>
                  <td>{item.service}</td>
                  <td>{item.subject}</td>
                  <td>
                    {new Date(
                      item.created_at.replace(" ", "T")
                    ).toLocaleDateString("en-IN")}
                  </td>
                  <td>{item.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ContactEnquiries;