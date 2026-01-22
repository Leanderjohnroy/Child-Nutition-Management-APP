import axios from "axios";
import React, { useEffect, useState } from "react";
import { Card, Button, Col, Row, Container } from "react-bootstrap";
import { useNavigate } from "react-router";

function Profile() {
    const Navigate = useNavigate()
  const [showchild, setshowChild] = useState([]);

  let parent = localStorage.getItem("parentId");
  let parentid = parent ? JSON.parse(parent) : null;
  console.log(parentid);

  let user = { ...showchild, userid: parentid ? parentid._id : null };
  function handledisplayuser(e) {
    e.preventDefault();
    axios.post(`http://92.205.109.210:8037/api/login`, user)
    .then((res) => {
      console.log("Login details...", res.data);
    });
  }

  function getchild() {
    if (!parentid || !parentid._id) return;
    axios.post("http://92.205.109.210:8037/api/getchild", {id: parentid._id})
            .then(res => {
                console.log("Child data recieved:", res.data);
                setshowChild(res.data.data)
            })
        }        

    useEffect(() => {           
        getchild();
    }, []);

    function handleremovechild(childId){
        axios.post("http://92.205.109.210:8037/api/deletebyidchild",{id: childId})
        .then(res =>{
            console.log("Deleted child successfully...",res.data);
            getchild()
        })
    }

    function handleeditchild(childId){
        axios.post("http://92.205.109.210:8037/api/updatebyidchild",{ id: childId , name:""})
        .then(res =>{
            console.log("Updated child details successfully...",res.data);
            getchild()
        })
        Navigate('/Home')
    }
          
  return (
    <div>
          <Container className="card-container">

      {/* <h2>Profile</h2> */}

      {parentid ? (
        <Card className="parent-card">
          <Card.Body>
            <Card.Title>Parent's Name: {parentid.parentsname}</Card.Title>
            <Card.Text>
              <p> Parent's Mobile No: {parentid.mobileno}</p>
            </Card.Text>
            <Button variant="danger">Delete</Button>
          </Card.Body>
        </Card>
      ) : (
        <p>No Profile Data Available</p>
      )}

      {/* Display Children Data */}
      {showchild.length > 0 ? (
        <div>
          <Row className="child-grid">
          {showchild.map((child, index) => (
            <Col key={index} xs={12} sm={6} md={4} lg={3}>
            <Card className="child-card">
              <Card.Body>
                <Card.Title>CHILD</Card.Title>
                <Card.Text>
                        <p>Name: {child.name} </p>
                        <p>Weight: {child.weight} </p>
                        <p>Height: {child.height} </p>
                        <p>BMI: {child.bmi}</p>
                </Card.Text>
                <button onClick={() => handleeditchild(child._id)}  >Edit</button>
                <button onClick={() => handleremovechild(child._id)}>Delete</button>
                {/* <Button >Update</Button>
                <Button  >Delete</Button> */}

              </Card.Body>
            </Card>

</Col>
          ))}
        </Row>
        </div>
      ) : (
        <p>No Children Data Found</p>
      )}
    </Container>

    </div>
  );
}

export default Profile;
