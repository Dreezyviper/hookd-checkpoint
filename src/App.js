import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor() {
    super();
    this.state = {
      person: {
        fullName: "Lionel Messi",
        bio: "Professional footballer from Argentina, widely regarded as one of the greatest players of all time.",
        imgSrc: "/hd-lionel-messi-adidas-inter-miami-transparent-background-701751712074716qlzklyzlol.png",
        profession: "Footballer",
      },
      shows: false,
      timeSinceMount: 0,
    };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMount: prevState.timeSinceMount + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  render() {
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div style={styles.container}>
        <h1 style={{ color: "#007bff" }}>React Class Component Checkpoint ⚛️</h1>

        <button style={styles.button} onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div style={styles.card}>
            <img src={person.imgSrc} alt={person.fullName} style={styles.image} />
            <h2>{person.fullName}</h2>
            <h4>{person.profession}</h4>
            <p style={styles.bio}>{person.bio}</p>
          </div>
        )}

        <p style={{ marginTop: 20 }}>
          ⏱ Time since component mounted: <strong>{timeSinceMount} seconds</strong>
        </p>
      </div>
    );
  }
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial, sans-serif",
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginBottom: "20px",
  },
  card: {
    backgroundColor: "#f8f9fa",
    display: "inline-block",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  image: {
    width: "200px",
    borderRadius: "10px",
  },
  bio: {
    maxWidth: "400px",
    margin: "10px auto",
    color: "#555",
  },
};

export default App;
