import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router'
import Swal from 'sweetalert2'
import { auth, provider } from './firebase/firebaseConfig'
import { signInWithPopup } from 'firebase/auth'
import { Button, Card, Container, Form } from 'react-bootstrap'

function Signin() {
    
    let Navigate = useNavigate()
    let [user,setuser] = useState({
        parentsname:"", mobileno:'',pwd:""
    })

    const [showPassword, setShowPassword] = useState(false);

const togglePassword = () => {
    setShowPassword(!showPassword);
};

    let check = (e) =>{
        setuser({...user,[e.target.name] :e.target.value})
    }
    let handlesignin = (e) =>{
        e.preventDefault()
        console.log("submited....",user);
        
        let newuser = {
            parentsname:user.parentsname,
            mobileno:user.mobileno,
            pwd:user.pwd,
            createdBy:user.parentsname
        }
        axios.post(`http://92.205.109.210:8037/api/signup`,newuser)
        .then(res => {
            console.log("signin  details...", res.data);
        })
        Swal.fire({
            title: "created up!",
            icon: "success",
            draggable: true
          });
          Navigate("/")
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
        {/* <form onSubmit={handlesignin}>
        <input className='signinput' type='text' onChange={check} name='parentsname' value={user.parentsname} placeholder='parents Name'/><br/>
        <input className='signinput' type='text' onChange={check} name='pwd' value={user.pwd} placeholder='Password'/><br/>
        <input className='signinput' type='text' onChange={check} name='mobileno' value={user.mobileno} placeholder='Mobile No'/><br/>
        <br/>
        <button className='signinbutton'>Submit</button><br/>
        </form>

        <button onClick={handleGoogleSignIn} className='loginbutton1'>signin with google</button> */}

<Container className="d-flex justify-content-center mt-5">
        <Card className="p-4 shadow-lg" style={{ width: '24rem' }}>
            <Card.Body>
                <Card.Title className="text-center mb-3">Sign In</Card.Title>
                <Form onSubmit={handlesignin}>
                    <Form.Group className="mb-3">
                        <Form.Control type="text" onChange={check} name="parentsname" value={user.parentsname} placeholder="Parents Name" />
                    </Form.Group>
                    
                    <Form.Group className="mb-3 position-relative">
                    <Form.Control
                        type={showPassword ? 'text' : 'password'}
                        onChange={check}
                        name="pwd"
                        value={user.pwd}
                        placeholder="Password"/>
                      <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"} password-toggle-icon`} onClick={togglePassword}></i>
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Control type="text" onChange={check} name="mobileno" value={user.mobileno} placeholder="Mobile No" />
                    </Form.Group>
                    <Button variant="primary" type="submit" className="w-100">Submit</Button>
                </Form>
                <hr />
                <Button variant="danger" onClick={handleGoogleSignIn} className="w-100 mt-2">
                    <i className="bi bi-google"></i> Sign in with Google
                </Button>
            </Card.Body>
        </Card>
    </Container>


    </div>
  )
}

export default Signin