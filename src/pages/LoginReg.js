import React from 'react'
import { useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import logo from '../images/logo.png'
import aa from "../images/aa.png"

const API_URL = process.env.REACT_APP_API_BASE_URL || ''; 

function LoginReg() {
    const navigate = useNavigate();
    const [loginEmail,setLoginEmail] = useState("");
    const [loginPass,setLoginPass] = useState("");
    const [firstName,setfirstname] = useState("");
    const [lastName,setlastname] = useState("");
    const [email,setEmail] = useState("");
    const [password,setpassword] = useState("");
    const [cPassword,setcpassword] = useState("");

  return (
    <>
    <div className='login'>
    <img className='logo' src={logo} alt="Logo" height={"70px"} width={"70px"}/>
    <p className='title'>DIGITAL ASSEST MANAGEMENT SYSTEM</p>
    
        <label className='loginemail' for="loginemail">Email :</label>
        <input required id='loginemail' placeholder='Enter registered email' name='email'></input>
        <label className='loginpass' for="loginpass">Password :</label>
        <input required type='password' id='loginpass' placeholder='Enter registered password' name='password'></input>
        <button className='loginbtn'>Login</button>
        <a href='#'>Forget password</a>
  
    </div>
    <hr></hr>
    <div className='register'>
        <img src={aa} id='aa' height={"455px"} width={"540px"}></img>
        <div className='bottom'>
        <p id='signup'>Sign Up</p>
        <input required id='firstname' placeholder='Enter Firstname' name='firstname'></input>
        <br></br>
        <input required id='lastname' placeholder='Enter Lastname' name='lastname'></input>
        <br></br>
        <input required id='email' type='email' placeholder='Enter Email' name='email'></input>
        <br></br>
        <input required id='regpass' placeholder='Create Password' name='regpass'></input>
        <br></br>
        <input required id='cpass' placeholder='Confirm Password' name='cpass'></input>
        <br></br>
        <button id='registerbtn'>Create Account</button>
        </div>
        <span id="footer">&#169; 2023 <a href ="http://sakthiportfolio.lovestoblog.com/?i=1">My portfolio</a></span>
    </div>
    </>
  )
}

export default LoginReg