import React from 'react'
import "./Footer.css";
<link rel="stylesheet" href="../style.css" />
import compatible from "../../css/img/html5-badge-h-css3-graphics-multimedia-performance-semantics.png";
import buscador1 from "../../css/img/chrome.png";
import buscador2 from "../../css/img/firefox-icon.png";
import buscador3 from "../../css/img/Opera_256x256.png";
import buscador4 from "../../css/img/safari.png";
import buscador5 from "../../css/img/android.png";
import buscador6 from "../../css/img/ios.png";

function Footer() {
    return (
      <>
        <footer
          className="
         w-full
         bg-black
         text-white
         overflow-hidden
        "
        >
          <div
            className="
                container 
                w-11/12
          mx-auto
          flex
          flex-col
          xs:flex-col
          md:flex-col
          lg:flex-row
        




          "
          >
            <div
              id="menu-footer"
              className="footer-box xs:w-11/12 xs:mx-auto xs:mt-3 md:w-11/12 md:mx-auto md:mt-3 lg:w-80 lg:m-10"
            >
              <h5 className="footer-header">Menu</h5>
              <ul className=" footer-menu">
                <li>
                  <a href="">INICIO</a>
                </li>
                <li>
                  <a href="">BLOG</a>
                </li>
                <li>
                  <a href="">FORMACIÓN</a>
                </li>
                <li>
                  <a href="">CONTACTO</a>
                </li>
              </ul>
            </div>
            <div
              id="location"
              className="footer-box xs:w-11/12 xs:mx-auto xs:mt-3 md:w-11/12 md:mx-auto md:mt-3 lg:w-80 lg:m-10"
            >
              <h5 className="footer-header">¿Donde Estamos?</h5>
              <iframe
                className="w-full h-80 mt-3 border-4 border-gray-400 rounded-md shadow-md"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1880.3170684641502!2d-98.88336242589413!3d19.51437033276687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1e64ae540fd63%3A0xb929011b6aa6e08c!2sAv.%20Ju%C3%A1rez%20Nte.%2024%2C%20Centro%2C%2056100%20Texcoco%20de%20Mora%2C%20M%C3%A9x.!5e0!3m2!1ses-419!2smx!4v1762226269630!5m2!1ses-419!2smx"
                frameborder="0"
              ></iframe>
            </div>
            <div
              id="info"
              className="footer-box xs:w-11/12 xs:mx-auto xs:mt-3 md:w-11/12 md:mx-auto md:mt-3 lg:w-80 lg:m-10"
            >
              <h5 className="footer-header">Desarrollado con</h5>
              <p className="mb-5 text-center">
                <a href="#">
                  <img className="block mx-auto" src={compatible} />
                </a>
              </p>
              <h5 className="footer-header">Optimizado para</h5>
              <p className="browsers flex flex-row space-x-5 mb-6">
                <a href="#">
                  <img src={buscador1} />
                </a>
                <a href="#">
                  <img src={buscador2} />
                </a>
                <a href="#">
                  <img src={buscador3} />
                </a>
                <a href="#">
                  <img src={buscador4} />
                </a>
                <a href="#">
                  <img src={buscador5} />
                </a>
                <a href="#">
                  <img src={buscador6} />
                </a>
              </p>

              <h5 className="footer-header">AUTOR</h5>
              <p>&copy; EDUARDO MARQUEZ-</p>
            </div>
          </div>
        </footer>
      </>
    );
}

export default Footer
