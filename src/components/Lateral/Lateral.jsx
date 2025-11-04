import React from 'react'
import './Lateral.css';

function Lateral() {
  return (
    <div className=" continer  mx-auto " >
      <div>
        <h3 className="aside-header ">BUSCAR</h3>
        <div
          id="search"
          className="
        w-11/12
        h-7
        m-2.5
        mx-auto
        bg-white
        border
        border-gray-200
        rounded
        shadow-inner
        "
        >
          <form action="">
            <input
              type="text"
              className="w-10/12 h-6 boorder-none pl-1.5 rounded-md bg-transparent text-gray-400 trasition duration-200 outline-none focus:outline-none"
              placeholder="Buscar..."
            />
            <button type="submit" className="searchh">
              L
            </button>
          </form>
        </div>
        <h3 className="aside-header">LOGIN</h3>
        <div id="login" className="aside-box h-55">
          <form action="">
            <label className="login-icon">U</label>
            <input type="email" className="login-date" />
            <label className="login-icon-1">w</label>
            <input type="password" id="password" className="login-date" />
            <button type="submit" className="login-button ">
              Entrar
            </button>
            <input type="reset" className="login-button " value="Limpiar" />
            <a href="#" className="login-link">
              Registrarse
            </a>
            <a href="#" className="login-link">
              ¿Haz olvidado tu contraseña?
            </a>
          </form>
        </div>
        <h3 className="aside-header">REDES SOCIALES</h3>
        <div id="social-media" className="aside-box h-48">
          <div className="twitter group">
            <a href="#" className="social-media ">
              t
            </a>
            <p className="text-social-media">X</p>
          </div>
          <div className="facebook group">
            <a href="#" className="social-media">
              f
            </a>
            <p className="text-social-media">Facebook</p>
          </div>
          <div className="youtube group ">
            <a href="#" className='social-media'>y</a>
            <p className='text-social-media'>Youtube</p>
          </div>
        </div>
        <h3 className="aside-header">PATROCINADORES</h3>
        <div className="sponsors aside-box h-40"></div>
      </div>
    </div>
  );
}

export default Lateral
