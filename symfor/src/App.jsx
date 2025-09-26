import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { IoTime } from "react-icons/io5";
import { GiChickenOven } from "react-icons/gi";
import { FaHotjar } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { FaPlayCircle } from "react-icons/fa";

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='h-screen w-screen p-10'>
      <div className='flex flex-row  justify-between items-center mb-10'>
        <p className='font-serif text-lg bold font-bold text-3xl'>Foodieland </p>
        <div className='flex flex-row  gap-4'>
          <p>Home</p>
          <p>Recipes</p>
          <p>Blog</p>
          <p>Contact</p>
          <p>About us</p>
        </div>
        <div className='flex flex-row  gap-4'>
          <FaFacebookF/>
          <FaInstagram />
        </div>
      </div>
      <hr/>
      <div className='flex flex-row  gap-4 mt-5 bg-blue-300 rounded'>
        <div className='p-3'>
          <div className='flex flex-row  gap-4 bg-gray-300 p-2 rounded'>
            <FaHotjar />
            <p>Hot Recipes</p>
          </div>
          <h1 className='font-bold'>Spicy delicious chicken wings</h1>
          <br/>
          <p className='font-serif text'>Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim</p>
          <br/>
          <div className='flex flex-row  gap-4'>
            <div className='flex flex-row  gap-4 bg-gray-300 p-2 rounded'>
              <IoTime />
              <p>30 Mintues</p>
            </div>
            <div className='flex flex-row  gap-4 bg-gray-300 p-2 rounded'>
              <GiChickenOven />
              <p>chicken</p>
            </div>
            
          </div>
          <br/>
            <br/>
          <div className='flex flex-row  gap-4  justify-between mb-10'>
            <div className='flex flex-row  gap-4'>
              <CgProfile className='size-10' />
            <div>
              <p>Jonh Smith</p>
              <p>15 March 2022</p>
            </div>
            </div >
            <div className='flex flex-row  gap-2 text-white bg-black p-4 '>
              <p className=''>View recipes</p>
              <FaPlayCircle />
            </div>
            <div>
              
            </div>
          </div>
        </div>
        <div>
          <img className='h-120' src="https://blog.swiggy.com/wp-content/uploads/2024/02/Masala-Dosa-1024x538.jpg"/>
        </div>
        
      </div>
    </div>
  )
}

export default App
