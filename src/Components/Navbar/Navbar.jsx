import React from 'react'
import logo from '../../assets/logo.png'
import search_icon from "../../assets/search_icon.svg"
import bell_icon from "../../assets/bell_icon.svg"
import profile_icon from "../../assets/profile_img.png"
import caret_icon from "../../assets/caret_icon.svg"
import { Link } from 'react-router-dom'


function Navbar() {
  return (
    <>

        <nav className='w-full px-[6%] py-5 flex justify-between fixed text-[14px] text-[#e5e5e5] bg-gradient-to-b from-black/70 to-transparent z-[1]'>
            <div className="flex items-center gap-[50px]">
                <img src={logo} alt="Logo" className='w-[90px]'/>
                <ul className='flex items-center list-none gap-5'>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/tv-show">TV Show</Link>
                    </li>
                    <li>
                        <Link to="/movies">Movies</Link>
                    </li>
                    <li>
                         <Link to="/new-popular">New & Popular</Link>
                    </li>
                    <li>
                         <Link to="/languages">Browse by Languages</Link>
                    </li>
                </ul>
            </div>
            <div className='flex items-center gap-5 cursor-pointer relative group'>
                <img src={search_icon} alt="" />
                <p>Children</p>
                <img src={bell_icon} alt="" />
                <div className='flex items-center gap-2'>
                    <img src={profile_icon} alt="Profile" />
                    <img src={caret_icon} alt="Caret" />
                    <div  className="absolute group-hover:block top-full right-0 w-max bg-[#191919] px-[22px] py-[18px] rounded-[2px] underline z-[1] hidden">
                        <p className="text-[13px] cursor-pointer text-white">Sign Out of Netflix</p>
                    </div>
                </div>  
            </div>
        </nav>
    
    </>
  )
}

export default Navbar