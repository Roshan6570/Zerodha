// import React  from "react";


// function Login(){
//   return(
//     <div>
//       <h1>login</h1>
//     </div>

//   )
// }

// export default Login;

import React, { useState } from "react";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      setMsg(data.message);

      if (res.ok) {
        localStorage.setItem("user", JSON.stringify(data.user));
        setForm({ email: "", password: "" });
        console.log("Logged in user:", data.user);
      }
    } catch (err) {
      setMsg("Error logging in");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "100px" }}>
      <form
        onSubmit={handleSubmit}
        style={{ width: "350px", padding: "20px", border: "1px solid #ccc", borderRadius: "10px" }}
      >
        <h2 style={{ textAlign: "center" }}>Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          style={{ width: "100%", padding: "10px", margin: "10px 0" }}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          style={{ width: "100%", padding: "10px", margin: "10px 0" }}
          required
        />

        <button
          type="submit"
          style={{ width: "100%", padding: "10px", background: "green", color: "white", border: "none", borderRadius: "5px" }}
        >
          Login
        </button>

        {msg && <p style={{ textAlign: "center", marginTop: "10px" }}>{msg}</p>}
      </form>
    </div>
  );
}

export default Login;
