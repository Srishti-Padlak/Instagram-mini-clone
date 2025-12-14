import React from "react";

const Signup = () => {
  return (
    <div style={{ padding: "40px", fontSize: "20px" }}>
      <h2>Signup Page</h2>

      <input placeholder="Username" /><br /><br />
      <input placeholder="Email" /><br /><br />
      <input placeholder="Password" type="password" /><br /><br />

      <button>Signup</button>
    </div>
  );
};

export default Signup;
