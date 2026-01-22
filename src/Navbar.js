import React from "react";
import { NavLink } from "react-router-dom";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";

function NavigationBar() {
    function handlelogout(){
        localStorage.clear("parentId")
    }
    return (
        <Navbar  className="navbar-nav1">                    
        <span className="brand-title"> Child-Nutrition Management</span>

            <Container> 
                <Navbar.Brand>
                    
                </Navbar.Brand>
                <Nav className="ml-auto navbar-nav1">
                    <NavLink to="/Home" className="nav-link">Home</NavLink>
                    <NavLink to="/Profile" className="nav-link">Profile</NavLink>
                    {/* <NavLink to="/Food" className="nav-link">Food</NavLink> */}
                    <NavLink to="/About" className="nav-link">about</NavLink>
                    <NavLink to="/" className="nav-link">Logout</NavLink>
                </Nav>
            </Container>
        </Navbar>
    );
}

export default NavigationBar;
