import React from "react";

const Footer = () => {
  return (
    <React.Fragment>
      <footer className="w-full border-t border-gray-200 bg-white px-4 py-4 text-center text-sm text-gray-500 sm:text-start">
        {new Date().getFullYear()} © <span dir="ltr" className='ms-1 text-teal'>TECH</span>QAWAM .
      </footer>
    </React.Fragment>
  );
};

export default Footer;
