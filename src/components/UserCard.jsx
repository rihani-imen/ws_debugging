import React from "react";

import { Card } from "react-bootstrap";

const UserCard = ({ name, age, profession }) => {
  return (
    <Card className="mt-4 shadow">
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>Âge : {age}</Card.Text>
        <Card.Text>Profession : {profession}</Card.Text>
      </Card.Body>
    </Card>
  );
};

export default UserCard;
