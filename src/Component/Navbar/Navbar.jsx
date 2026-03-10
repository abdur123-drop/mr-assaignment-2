import React from 'react';

const Navbar = () => {
    return (
        <div className='bg-base-100 shadow-sm'>
            <div className="flex justify-between items-center py-4  max-w-19/20 md:max-w-17/18 lg:max-w-10/12 mx-auto">
  <div className="">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost md:hidden lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><a>Home</a></li>
      <li><a>Changelon</a></li>
      <li><a>Download</a></li>
      <li>
        <details>
          <summary>Resource Center</summary>
          <ul className="bg-base-100 rounded-t-none p-2 w-full z-50">
            <li><a>FAQ</a></li>
            <li className='z-50'><a>Blog</a></li>
          </ul>
        </details>
      </li>
      <li><a>Contact</a></li>
      </ul>
    </div>
    <a className="text-lg font-bold md:text-xl lg:text-2xl">CS - Ticket System</a>
  </div>
  <div className='flex items-center'>
    <div className="hidden md:flex lg:flex">
    <ul className="menu menu-horizontal px-2">
      <li><a>Home</a></li>
      <li><a>Changelon</a></li>
      <li><a>Download</a></li>
      <li>
        <details>
          <summary>Resource Center</summary>
          <ul className="bg-base-100 rounded-t-none p-2 w-full">
            <li><a>FAQ</a></li>
            <li><a>Blog</a></li>
          </ul>
        </details>
      </li>
      <li><a>Contact</a></li>
    </ul>
  </div>
  <div className="">
    <a className="btn btn-primary md:text-xs lg:text-lg px-4 md:px-2 lg:px-4">+ New Ticket</a>
  </div>
  </div>
</div>
        </div>
    );
};

export default Navbar;