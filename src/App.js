import React, { Component } from "react";

import { Container } from "react-bootstrap";

import UserProfile from "./components/UserProfile";

class App extends Component {
  state = {
    user: {
      name: "Imen Rihani",
      age: 32,
      profession: "Développeuse",
      show: false
    }
  };

 toggleProfile = () => {
  this.setState({
    user: {
      ...this.state.user,
      show: !this.state.user.show
    }
  });
};


  render() {
    return (
      <Container className="mt-5 text-center">
        <h1>React Debug Checkpoint</h1>

        <button className="btn btn-primary mt-3" onClick={this.toggleProfile}>
          Afficher Profil
        </button>

        <UserProfile user={this.state.user} />
      </Container>
    );
  }
}

export default App;
