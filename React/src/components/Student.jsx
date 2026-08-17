import React from 'react'

const Student = () => {
  return (
    <div style={{ border: "2px solid red", width: "300px", height: "400px" }}>
      <h3 style={{ color: "red" }}> Student ID Card</h3>
      <img
        src="https://i.pinimg.com/originals/84/2e/35/842e35f4ded1dc56f604f3ff7098ae82.jpg"
        alt=""
        height={"150px"}
        width={"150px"}
      />
      <h3>John Doe</h3>
      <h3>10th class</h3>
    </div>
  );
}

export default Student
