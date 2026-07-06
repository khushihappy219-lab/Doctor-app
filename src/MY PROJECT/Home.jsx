import React, { useState } from 'react'
import Aurora from './Animation/Aurora.jsx'
import './Tailwind.css'

import Hospitalimage from '../assets/aspatal.jpeg'
import { Link } from "react-router-dom";


const Navbar = () => {
  
    let[formdata,setFormdata]=useState({
        username: "",
    age: "",
    email: "",
    contact: "",
    date: "",
    doctor: ""
    })

    function fun(event){
        let{name,value}=event.target
    setFormdata({...formdata,[name]:value})
    }

    
    const handleSubmit = (e) => {
  e.preventDefault();

  console.log("form submitted");


  const loginUser = localStorage.getItem("loginData");
   console.log(loginUser);
   
  if (!loginUser.email) {
    alert(" Please Login First");
    return;
  }

  if (
    !formdata.username ||
    !formdata.age ||
    !formdata.email ||
    !formdata.contact ||
    !formdata.date ||
    !formdata.doctor
  ) {
    alert("Please fill all fields");
    return;
  }

  
  alert("Your Appointment is booked");
};

  return (
    <>
      <h1></h1>

      <Link to="/About">
        
      </Link>
    
    <header>
   
    
    {/* mainpage-heading ,button and aurora starts */}
    <div className=' relative w-full h-screen size-3  '>
<Aurora
  colorStops={["#7cff67","#B497CF","#5227FF"]}
  blend={0.5}
  amplitude={1.0}
  speed={1}
  
/>
  

<div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
    <h1 className="text-4xl font-bold mb-4 text-amber-50">
      Welcome to Clinicare Multispeciality Hospital, Bhopal
    </h1>

    <p className="text-xl font-semibold mb-6 max-w-3xl">
      Welcome to Clinicare Multispeciality Hospital, Bhopal – offering advanced,
compassionate healthcare with expert doctors and modern medical facilities.
    </p>

    <button className="bg-emerald-400 px-6 py-2 text-white font-bold rounded">
      Visit Us Now
    </button>
  </div>
  
</div>
{/* mainpage-heading ,button and aurora ends hogya */}
{/* section1 starts */}
<section>
  <main>
    <h2 className="text-5xl font-bold text-pink-950 pl-20">
  Your Health, Because We Care. ❤️🏥
</h2>

<p className="text-xl text-black max-w-3xl pl-40" >
  Providing Advanced Healthcare with Compassion, Excellence, and Trust.
  Our experienced doctors and modern facilities ensure the highest
  standards of patient care and medical treatment.
</p>


    <div className=" w-[50%] h-[70vh] bg-cover bg-center pl-24 justify-center items-center mx-auto "style={{
      backgroundImage:`url(${Hospitalimage})`,
      backgroundPosition:'center',
      backgroundRepeat:'no-repeat',
    }}>
   
    </div>
  </main>
</section>
</header>
{/* booking appoinment form  started from here */}

<h1 className="text-3xl font-bold text-center text-emerald bg-emerald-400  h-20 flex items-center justify-center font-serif">Book An Appointment Now!</h1>
<div className=' flex items-center justify-center font-semibold font-serif bg-amber-100 mb-'>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" name="username" onChange={fun} /><br /><br />

        <label htmlFor="">Age:</label>
            <input type="text"name="age" onChange={fun} /> <br /> <br />

        <label>Email:</label>
        <input type="text" name="email" onChange={fun} />
        <br /><br />

        <label>Contact:</label>
        <input type="contact" name="contact" onChange={fun} />
        <br /><br />

        <label>Date :</label>
        <input type="date" name="date" onChange={fun}  />
        <br /><br />
        <label>Select Doctor :</label>

<select
  name="doctor"
  onChange={fun}
  className="w-full border p-3 rounded-lg"
>
  <option value="">Choose a Doctor 👨‍⚕️</option>
  <option value="Dr. JI Chang">Dr. JI Chang (Cardiologist)</option>
  <option value="Dr. Aniket Badoni">Dr. Aniket Badoni (Pulmonologist)</option>
  <option value="Dr. Khushi Malviya">Dr.Khushi Malviya (Pediatrician)</option>
  <option value="Dr. Shiv Farkale">Dr. Shiv Farkale (Neurologist)</option>
  <option value="Dr. Lucky Negi">Dr. Lucky Negi (Orthopedics)</option>
  <option value="Dr. Utpal Kumar">Dr. Utpal Kumar (ENT Specialist)</option>
  <option value="Dr.  Ritu Sinha ">Dr.Ritu Sinha(Gynaecologist)</option>
  <option value="Dr. Diksha Kohli">Dr.Diksha Kohli  (Dermatologist)</option>
  <option value="Dr. Ritik Singh">Dr. Ritik Singh (ophthalmologist)</option>
  <option value="Dr. Siddarth Israni">Dr. Siddarth Israni (Psychologist)</option>

  
</select>

<br /><br />
        <button type="submit" className='bg-emerald-400 px-18 py-2 text-shadow-black text-[20px] font-bold rounded'>📅 Make  An Appointment </button>
      </form>
      </div>
      <div className='w-full'>
        <iframe
  width="1000"
  height="315"
  src="https://www.youtube.com/embed/FyXADQyTssM?start=49&autoplay=1&mute=1"
  title="Hospital Video"
  frameBorder="0"
  allow="autoplay; encrypted-media"
  allowFullScreen
></iframe>



  <button onClick={() => window.location.href = "tel:9669690836"}className="bg-emerald-400 px-6 py-2 text-white font-bold rounded">
    📞 Call Us Now on 9669690836,9977000651
  </button>
      </div>

<footer>
        <div className='flex justify-center items-center gap-20 bg-black text-amber-50'>
        <div>
            <h4 className='font-bold flex justify-center items-center'>For more updates:</h4>
       <h3 className='font-bold'>Our departments</h3>
       
        <p>Neurology</p>
        <p>Orthopedics</p>
        <p>Urology & more</p>
        </div>
        <div>
          <h3 className='font-bold'>Useful links</h3>
        <p>Privacy policy</p>
        <p>Terms and conditions</p>
        <p>Contact us</p>  
        </div>
        <div>
            <h3 className='font-bold'>Support</h3>
        <p>Help Center</p>
        <p>Cancellation</p>
        <p>Refund Status</p>
        </div>
        <div>
            <h3 className='font-bold'>Follow Us</h3>
        <p>Instagram</p>
        <p>LinkedIn</p>
        <p>Twitter</p>
        </div>
        <div>
            <h3 className='font-bold'>Payment</h3>
        <p>UPI</p>
        <p>Cash</p>
        <p>Debit/Credit cards</p>
        </div>
        </div>
     </footer>
   
 </>
  )
}

export default Navbar


