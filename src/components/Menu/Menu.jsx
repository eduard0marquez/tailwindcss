import React from 'react'
import './Menu.css';
function Menu() {
  return (
    <div className="bg-black font-sans text-white h-20 max-[768px]:h-36 ">
      <div
        className="container 
      w-10/12
       mx-auto
       max-[768px]:flex-col
       flex
       flex-row
       bebas
       
       "
      >
        <div id="logo" className="flex-1 max-[768px]:mx-auto">
          <div
            className="
                  w-64 
                  pt-0-5
                   pb-0.5
                   bg-gray-400
                   text-center
                   tracking-wider
                   cursor-pointer
                   overflow-hidden
                   transition
                   duration-300
                   rounder-sm
                   bg-primary
                   hover:text-black
                   hover:bg-gray-200
                   rounded-md
                   mt-4
                   ml-6
                   group
                   max-[768px]:m
                   "
          >
            <span
              className="
            symbol
            block
            float-left
            text-3xl
            mt-1
            ml-11
            animate-spin
            group-hover:animate-from-bellow"
            >
              S
            </span>
            <h3 className="block float-right text-4xl mt-1.5 mr-16 transition duration-100 group-hover:animate-from-right">
              TAILWIND
            </h3>
          </div>
        </div>
        <nav className="flex-1 ">
          <ul
            className="
          flex
          flex-row
          h-20
          items-center
          md:justify-end
          text-2xl
          text-center
          mr-6
          max-[768px]:mr-0
          max-[768px]:text-center
          "
          >
            <li className="menu-item">
              <a href="#" className="menu-item-a">
                INICIO
              </a>
            </li>
            <li className="menu-item">
              <a href="#" className="menu-item-a">
                BLOG
              </a>
            </li>
            <li className="menu-item">
              <a href="#" className="menu-item-a">
                FORMACION
              </a>
            </li>
            <li className="menu-item">
              <a href="#" className="menu-item-a">
                CONTACTO
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default Menu
