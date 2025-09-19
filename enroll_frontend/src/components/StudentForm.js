import React, { useState } from "react";

function StudentForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
    date_of_birth: ""
  });

  const [submitted, setSubmitted] = useState(false);

  // handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

 

const response = await fetch("http://127.0.0.1:8000/api/students/", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(form)

});

    if (response.ok) {
      setSubmitted(true);
    } else {
      alert("Could not submit. Check your Django backend.");
    }
  };

  // show thank you after submit
  if (submitted) {
    return <h3 className="thank-you">✅ Thank you! Have a great day 🎉</h3>;
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2 className="title">🎓 Student Enrollment</h2>

      <label>Full Name</label>
      <input
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        required
      />

      <label>Email</label>
      <input
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
        required
      />

      <label>Course</label>
      <select name="course" value={form.course} onChange={handleChange} required>
        <option value=""> </option>
        <option value="CSE">Computer Science Engineering</option>
        <option value="EEE">Electrical & Electronics Engineering</option>
        <option value="MECH">Mechanical Engineering</option>
        <option value="IT">Information Technology</option>
        <option value="BBA">Bachelor of Business Administration</option>
        <option value="MBA">Master of Business Administration</option>
      </select>

      <label>Date of Birth</label>
      <input
        type="date"
        name="date_of_birth"
        value={form.date_of_birth}
        onChange={handleChange}
        required
      />

      <button type="submit" className="submit-btn">Submit</button>
    </form>
  );
}

export default StudentForm;
