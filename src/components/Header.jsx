import { faFacebook, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faTwitter } from "@fortawesome/free-brands-svg-icons/faTwitter";
import { faUser } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

const Header = () => {
  return (
    <>
      <div className="flex justify-between items-center">
 <img className="w-25"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRylqV8a30LMFp2QZXmLhg--jELcgZebvp6tB0TL7h42eDAzlNyponin6M&s"
        alt=""
      />

      <h1 className="text-center text-4xl" >BOOK STORE</h1>
      <div className="me-7">
        <FontAwesomeIcon icon={faInstagram} />
        <FontAwesomeIcon icon={faTwitter} />
        <FontAwesomeIcon  icon={faFacebook} />
        <button className="border-2 p-3 font-bold hover:bg-black hover:text-white rounded-2xl">
          
          <FontAwesomeIcon icon={faUser} />
          Login
        </button>
      </div>
      </div>

      <div>
<div className="flex justify-center bg-black text-white">

  <button className="m-5" href="">Home</button>
   <button className="m-5" href="">Books</button>
    <button className="m-5" href="">Careers</button>
     <button className="m-5" href="">Contact</button>
      
</div>
      </div>
  
    </>
  );
};

export default Header;
