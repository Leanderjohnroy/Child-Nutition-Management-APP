import axios from 'axios';
import { signInWithPopup } from 'firebase/auth';
import React, { useState } from 'react'
import { useNavigate } from 'react-router';
import { auth, provider } from './firebase/firebaseConfig';
import { Container } from 'react-bootstrap';
import Swal from 'sweetalert2';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

function Login() {

    let Navigate = useNavigate()

    let [user,setuser] = useState({
        mobileno:"",
        pwd:""
    })
    const [showPassword, setShowPassword] = useState(false);

    const togglePassword = () => {
        setShowPassword(!showPassword);
      };
      

    let changer = (e) =>{
        setuser({...user, [e.target.name] : e.target.value})
    }
    function handlelogin(e){
        e.preventDefault()

        axios.post(`http://92.205.109.210:8037/api/login`,user)
        .then(res => {
            console.log("Login  details...", res.data);
            localStorage.setItem("parentId",JSON.stringify(res.data.data))
            
            if(res.data.success){
                Swal.fire({
                            title: "created up!",
                            icon: "success",
                            draggable: true
                          });
                Navigate('/Home')
            }
        })
        console.log(user);
    }

    let createacc = () =>{
        Navigate("/Signin")
    }
    const handleGoogleSignIn = async () => {
                try {
                  const result = await signInWithPopup(auth, provider);
                  console.log("User:", result.user);
                  Navigate("/Home")
                } catch (error) {
                  console.error("Error signing in:", error);
                }
              };

  return (

    <div>
        <Container className="d-flex flex-column align-items-center mt-4">
        <h2 className='loginhead'></h2>

        <form onSubmit={handlelogin}>Login
        <input className='loginbut' type='text' onChange={changer} name='mobileno' value={user.mobileno} placeholder='Mobile No' /><br/>
        
        
        <div className="password-container">
        <input className="loginbut" type={showPassword ? 'text' : 'password'} onChange={changer} name="pwd" value={user.pwd}
        placeholder="Password"/>
        <FontAwesomeIcon
        icon={showPassword ? faEyeSlash : faEye} onClick={togglePassword} className="password-toggle-icon"/>
        </div>

        <button className='loginbutton'>Submit</button>
        </form>

        <button onClick={createacc} className='loginbutton1'>Create an account</button>
        
        <button onClick={handleGoogleSignIn} className='loginbutton1'>signin with google</button>
        </Container>

    </div>
  )
}

export default Login