"use client";
import { useEffect, useState } from "react";

export default function ShowSchoolsPage() {
  const [schools, setSchools] = useState([]);

  // Fetch all schools on page load
  useEffect(() => {
    async function fetchSchools() {
      try {
        const res = await fetch("/api/showSchools");
        const data = await res.json();
        setSchools(data);
      } catch (error) {
        console.error("Error fetching schools:", error);
      }
    }
    fetchSchools();
  }, []);

  // Handle delete button
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this school?")) return;
    try {
      await fetch(`/api/deleteSchool?id=${id}`, { method: "DELETE" });
      setSchools(schools.filter((school) => school.id !== id));
    } catch (error) {
      console.error("Error deleting school:", error);
    }
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif", background: "#f5f7fa", minHeight: "100vh" }}>
      <h1
        style={{
          textAlign: "center",
          marginBottom: "1.5rem",
          color: "#222",
          fontSize: "2rem",
          fontWeight: "bold",
          letterSpacing: "1px",
          position: "relative",
        }}
      >
        Show Schools
        <span
          style={{
            display: "block",
            width: "80px",
            height: "4px",
            backgroundColor: "#0070f3",
            margin: "0.5rem auto 0",
            borderRadius: "2px",
          }}
        ></span>
      </h1>

      {schools.length === 0 ? (
        <p style={{ textAlign: "center", fontSize: "16px" }}>No schools found.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {schools.map((school) => (
            <div
              key={school.id}
              style={{
                background: "white",
                padding: "1.5rem",
                borderRadius: "8px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            >
              <h3 style={{ marginBottom: "0.5rem", color: "#0070f3" }}>{school.name}</h3>
              {school.image && (
                <img
                  src={school.image}
                  alt={school.name}
                  style={{
                    width: "100%",
                    maxHeight: "200px",
                    objectFit: "cover",
                    borderRadius: "5px",
                    marginBottom: "1rem",
                  }}
                />
              )}
              <p><strong>Address:</strong> {school.address}</p>
              <p><strong>City:</strong> {school.city}</p>
              <p><strong>State:</strong> {school.state}</p>
              <p><strong>Contact:</strong> {school.contact}</p>
              <p><strong>Email:</strong> {school.email_id}</p>
              <button
                onClick={() => handleDelete(school.id)}
                style={{
                  marginTop: "1rem",
                  padding: "8px 12px",
                  backgroundColor: "#d9534f",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  transition: "0.3s background-color",
                }}
                onMouseOver={(e) => (e.target.style.backgroundColor = "#c9302c")}
                onMouseOut={(e) => (e.target.style.backgroundColor = "#d9534f")}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
