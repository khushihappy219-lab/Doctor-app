import hospitalimg from "../assets/Clinicare.jpeg";
import { useNavigate } from "react-router-dom";
import "./Signup.css";
import { useState } from "react"

export const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    gmail: "",
    number: "",
    password: "",
    confirmpassword: "",
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const submit = (e) => {
    e.preventDefault()


    if (
      !form.username &&
      !form.gmail &&
      !form.number &&
      !form.password &&
      !form.confirmpassword
    ) {
      alert("Please fill all fields")
      return
    }

    if (form.passward !== form.conpassward) {
      alert("Passwords do not match")
      return;
    }

    let users = JSON.parse(localStorage.getItem("user")) || [];

    const alreadyUser = users.find(
      (user) => user.username === form.username
    );

    if (alreadyUser) {
      alert("User already exists")
      return;
    }

    users.push(form)
    localStorage.setItem("user", JSON.stringify(users));

    alert("Signup successful");


    setForm({
      username: "",
      gmail: "",
      number: "",
      password: "",
      confirmpassword: "",
    })
    navigate("/login");
  }

  return (
    <form onSubmit={submit} align='center'>
      <div className="loginpage" style={{
backgroundImage: `url(${hospitalimg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh",
        }}>
        <div className="rigipage">
          <h1 className="font-bold text-4xl italic mt-4 ">Welcome to Clinicare </h1> <br /> 

          Enter Name :<input  className="inputbox1" type="text" placeholder="Enter your User Name" name="username" value={form.username} onChange={handleChange} /><br /><br />

          Enter Email: <input  className="inputbox1" type="email" placeholder="Enter your Email" name="gmail" value={form.gmail} onChange={handleChange} /><br /><br />

          Enter Number:<input  className="inputbox1" type="tel" placeholder="Enter your Phone Number" name="number" value={form.number} onChange={handleChange} /> <br /><br />

          Enter Password:<input  className="inputbox1" type="password" placeholder="Enter your Password" name="password" value={form.password} onChange={handleChange} />   <br /><br />

          Enter Confirm Password:<input   className="inputbox1" type="password" placeholder="Re-enter your Password" name="confirmpassword" value={form.confirmpassword} onChange={handleChange} />  <br /><br />
          <br />

          <label><input type="checkbox" required /> I accept the terms and conditions </label>     <br />  

          <button className="btn1" type="submit">Sign Up</button>
        </div>
      </div>
    </form>
  )
}

export default Signup