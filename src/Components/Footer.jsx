import "./Footer.css";

import logo from "../assets/logo.png";

import {
    FaFacebookF,
    FaTwitter,
    FaInstagram,
    FaTelegramPlane,
    FaYoutube,
    FaLinkedinIn,
    FaGoogle,
    FaDiscord
} from "react-icons/fa";

import {
    SiTiktok,
    SiRss
} from "react-icons/si";

function Footer(){

return(

<footer className="footer">

<div className="container">

<div className="row gy-5">

{/* LOGO */}

<div className="col-lg-3 col-md-6">

<img
src={logo}
className="footerLogo"
/>

<p>Ademass Training Development</p>

<p>Polo Digital</p>

<p>29003 Málaga, ESPAÑA</p>

<h6>info@ademass.com</h6>

</div>

{/* LEGAL */}

<div className="col-lg-3 col-md-6">

<h3>Legal</h3>

<ul>

<li>Aviso Legal</li>

<li>Términos y Condiciones</li>

<li>Política de Privacidad</li>

<li>Política de Cookies</li>

</ul>

</div>

{/* ENLACES */}

<div className="col-lg-3 col-md-6">

<h3>Enlaces</h3>

<ul>

<li>Campus</li>

<li>Empresas</li>

<li>Comunidad</li>

<li>Staff</li>

</ul>

</div>

{/* REDES */}

<div className="col-lg-3 col-md-6">

<h3>Redes Sociales</h3>

<div className="social">

<div className="facebook"><FaFacebookF/></div>

<div className="twitter"><FaTwitter/></div>

<div className="instagram"><FaInstagram/></div>

<div className="telegram"><FaTelegramPlane/></div>

<div className="tiktok"><SiTiktok/></div>

<div className="youtube"><FaYoutube/></div>

<div className="linkedin"><FaLinkedinIn/></div>

<div className="rss"><SiRss/></div>

<div className="google"><FaGoogle/></div>

</div>

<button className="discord">

<FaDiscord/>

Discord

</button>

</div>

</div>

<div className="copyright">

Ademass © Todos los derechos reservados. Versión: 0.8.0

</div>

</div>

</footer>

)

}

export default Footer;