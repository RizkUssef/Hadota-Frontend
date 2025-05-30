import React from 'react'
import logo from "../../assets/Logo.svg";

export default function Logo() {
  return (
    <div className='pt-2 fixed'>
      <img src={logo} alt="logo" />
    </div>
  );
}
