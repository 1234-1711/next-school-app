"use client";
import { useState } from "react";

export default function AddSchoolPage() {
  const [form, setForm] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
    contact: "",
    image: "",
    email_id: "",
  });

  // Handle text inputs
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm({ ...form, image: reader.result }); // Base64 string
    };
    reader.readAsDataURL(file);
  };

  // Submit the form
  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("/api/addSchool", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    alert("School added successfully!");
    setForm({
      name: "",
      address: "",
      city: "",
      state: "",
      contact: "",
      image: "",
      email_id: "",
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f7fa",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "2rem 3rem",
          borderRadius: "10px",
          boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
          width: "400px",
        }}
      >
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
          Add School
          <span
            style={{
              display: "block",
              width: "50px",
              height: "4px",
              backgroundColor: "#0070f3",
              margin: "0.5rem auto 0",
              borderRadius: "2px",
            }}
          ></span>
        </h1>

        <form onSubmit={handleSubmit}>
          {/* Render all text fields except image */}
          {Object.keys(form)
            .filter((field) => field !== "image")
            .map((field) => (
              <div key={field} style={{ marginBottom: "1.2rem" }}>
                <label
                  htmlFor={field}
                  style={{
                    display: "block",
                    marginBottom: "0.5rem",
                    fontWeight: "bold",
                    color: "#555",
                    textTransform: "capitalize",
                  }}
                >
                  {field.replace("_", " ")}:
                </label>
                <input
                  id={field}
                  name={field}
                  value={form[field]}
                  onChange={handleChange}
                  required
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "10px",
                    border: "1px solid #ccc",
                    borderRadius: "5px",
                    fontSize: "14px",
                    outline: "none",
                    transition: "0.3s border-color",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#0070f3")}
                  onBlur={(e) => (e.target.style.borderColor = "#ccc")}
                />
              </div>
            ))}

          {/* Image upload field */}
          <div style={{ marginBottom: "1.2rem" }}>
            <label
              htmlFor="image"
              style={{
                display: "block",
                marginBottom: "0.5rem",
                fontWeight: "bold",
                color: "#555",
              }}
            >
              Upload Image:
            </label>
            <input
              type="file"
              accept="image/*"
              id="image"
              onChange={handleImageUpload}
              required
              style={{
                display: "block",
                width: "100%",
                padding: "8px",
                fontSize: "14px",
              }}
            />
            {form.image && (
              <img
                src={form.image}
                alt="Preview"
                style={{
                  marginTop: "1rem",
                  width: "100%",
                  borderRadius: "5px",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                }}
              />
            )}
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#0070f3",
              color: "white",
              border: "none",
              borderRadius: "5px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "0.3s background-color",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#0056b3")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#0070f3")}
          >
            Add School
          </button>
        </form>
      </div>
    </div>
  );
}
