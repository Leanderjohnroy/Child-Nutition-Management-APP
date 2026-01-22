import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

function ChildCard({ addchild }) {
      console.log("Received child data in ChildCard:", addchild);


  return (
    <div>
      <h2>Children Details</h2>
      {addchild && addchild.length > 0 ? (addchild.map((child, index) => (
          <Card key={index} className="mb-3">
            <Card.Body>
              <Card.Title>Name: {child.name}</Card.Title>
              <Card.Text>
                <p>Age: {child.age}</p>
                <p>Gender: {child.gender}</p>
                <p>Weight: {child.weight} kg</p>
                <p>Height: {child.height} cm</p>
                <p>BMI: {child.bmi}</p>
              </Card.Text>
              <Button variant="danger">Delete</Button>
            </Card.Body>
          </Card>
        ))
      ) : (
        <p>No children data available</p>
      )}
    </div>
  );
}

export default ChildCard;
