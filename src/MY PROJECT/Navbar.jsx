import React from 'react'
import {Link} from 'react-router-dom'


const Navbar = () => {
  return (
    <>
     <div className='w-full h-10 flex  items-center gap- border-amber-300 bg-blue-300 text-gray-900 font-extrabold justify-center  pl-5' >
        <nav>
            
            <ul className='flex gap-12 text-amber-50 '>
              
                <li className='text-green-600 '>💙Clinicare</li>
                <li>
                <Link to='/home'>Home</Link>
                    </li>
                <li><Link to='/about'>About</Link> </li>
                <li><Link to='/doctors'>Doctors</Link></li>
                <li><Link to='/appointments'>Appointments</Link></li>
                <li><Link to='/contact'>Contact</Link></li>
                <button className='text-amber-50'>
                    <Link to='/login'>Login</Link></button>
                <button className='text-amber-50'>
                   <Link to='/signup'>Signup</Link> </button>
                </ul>
        </nav>
        {/* header part ends */}
        
        </div>
    </>
  )
}

export default Navbar