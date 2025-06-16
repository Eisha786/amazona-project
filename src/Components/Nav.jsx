import React from 'react'
import { FaCartShopping } from "react-icons/fa6";
import { FaUser } from "react-icons/fa6";

function Nav() {
  return (
    <div className='bg-slate-900 h-20 flex items-center justify-between'>
      <div className='flex ml-10'>
      <h1 className='text-white mr-10'>UMAIRS TECH STORE</h1>
      <input type="text" placeholder="Search Prod" className='h-8 bg-[#f7f7f9] text-black pl-3 w-20 text-[10px]'/>
    <button className='border border-[#4BB573] h-8 w-20 border-x-2 border-y-2 text-[#4BB573]'>SEARCH</button>
    </div>
    <div className='flex gap-2'>
    <li className='flex text-[#FFFFFF8C] items-center uppercase'><FaCartShopping className='text-[#FFFFFF8C]'/>Cart</li>
    <li className='flex text-[#FFFFFF8C] items-center uppercase mr-10'><FaUser className='text-[#FFFFFF8C]'/>Sign In</li>
    </div>
    </div>
  )
}

export default Nav