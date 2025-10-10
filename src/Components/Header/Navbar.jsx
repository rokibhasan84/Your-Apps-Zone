import React from 'react';
import { Link, Links } from 'react-router';
import MyLogo from '../../assets/logo-1.png'
import github from '../../assets/github-logo.png'
import HomeImg from '../../assets/Home.png'

const Navbar = () => {
  const links = <>
  <Link to='/'><li> Home</li></Link>
  <Link to='/apps'><li>Apps</li></Link>
  <Link to='/installation'><li>Installation</li></Link>
  </>
    return (
        <div className="navbar bg-base-100 max-w-[1140px] mx-auto items-center">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-35 p-2 shadow">
        {links}
      </ul>
    </div>
    <Link to='/'>
      <img className='w-[25px] md:w-[35px] ' src={MyLogo} alt="" />
    </Link>
    <Link to='/'>
    <span className="text-xs md:text-xl ml-2"><span className='text-[#0BDF74]'>Your </span><span className='text-[#903DE8]'>Apps </span><span className='text-[#FDBA21]'>Zone</span></span>
    </Link>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 font-bold gap-8">
      {links}
    </ul>
  </div>
  <div className="navbar-end">
    <a href='https://github.com/rokibhasan84/' className="btn bg-gradient-to-r from-[#4e0fe0] to-[#955de4] text-white "><img src={github} alt="" />Contribute</a>
  </div>
</div>
    );
};

export default Navbar;