//  import React from "react";


//  function Signup(){
//   return(
// <div>
//   <h1>Sign up</h1>
// </div>
//   )
//  };


// export default Signup;

// import React, { useState } from "react";

// function Signup() {
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const [msg, setMsg] = useState("");

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await fetch("http://localhost:5000/api/auth/signup", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });

//       const data = await res.json();
//       setMsg(data.message);

//       if (res.ok) {
//         setForm({ name: "", email: "", password: "" });
//       }
//     } catch (err) {
//       setMsg("Error signing up");
//     }
//   };

//   return (
//     <div style={{ display: "flex", justifyContent: "center", marginTop: "100px" }}>
//       <form
//         onSubmit={handleSubmit}
//         style={{ width: "350px", padding: "20px", border: "1px solid #ccc", borderRadius: "10px" }}
//       >
//         <h2 style={{ textAlign: "center" }}>Signup</h2>

//         <input
//           type="text"
//           name="name"
//           placeholder="Full Name"
//           value={form.name}
//           onChange={handleChange}
//           style={{ width: "100%", padding: "10px", margin: "10px 0" }}
//           required
//         />

//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={form.email}
//           onChange={handleChange}
//           style={{ width: "100%", padding: "10px", margin: "10px 0" }}
//           required
//         />

//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={form.password}
//           onChange={handleChange}
//           style={{ width: "100%", padding: "10px", margin: "10px 0" }}
//           required
//         />

//         <button
//           type="submit"
//           style={{ width: "100%", padding: "10px", background: "blue", color: "white", border: "none", borderRadius: "5px" }}
//         >
//           Signup
//         </button>

//         {msg && <p style={{ textAlign: "center", marginTop: "10px" }}>{msg}</p>}
//       </form>
//     </div>
//   );
// }

// export default Signup;
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      setMsg(data.message);

      if (res.ok) {
        setForm({ name: "", email: "", password: "" });
        // redirect to login page after successful signup
        navigate("/login");
      }
    } catch (err) {
      setMsg("Error signing up");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "100px" }}>
      <form
        onSubmit={handleSubmit}
        style={{ width: "350px", padding: "20px", border: "1px solid #ccc", borderRadius: "10px" }}
      >
        <h2 style={{ textAlign: "center" }}>Signup</h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          style={{ width: "100%", padding: "10px", margin: "10px 0" }}
          required
        />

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
          style={{ width: "100%", padding: "10px", background: "blue", color: "white", border: "none", borderRadius: "5px" }}
        >
          Signup
        </button>

        {msg && <p style={{ textAlign: "center", marginTop: "10px" }}>{msg}</p>}

        <p style={{ textAlign: "center", marginTop: "10px" }}>
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;
