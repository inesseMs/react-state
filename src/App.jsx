import React, { Component } from "react";
import fond from "./assets/fond.jpeg";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      person: {
        fullName: "Lakhdar Belloumi",
        bio: "Algerian football legend, African Player of the Year 1982. Known for his incredible dribbling and vision on the pitch.",
        imgSrc: "data:image/jpeg;base64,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",
        profession: "Football Player",
      },
      show: false,
      timeSinceMounted: 0,
    };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMounted: prevState.timeSinceMounted + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow() {
    this.setState({ show: !this.state.show });
  }

  render() {
    const { person, show, timeSinceMounted } = this.state;

    return (
      <div style={styles.page}>

        <h1 style={styles.title}> Profile Card</h1>

        <p style={styles.timer}>
          ⏱ Time since mounted: <strong>{timeSinceMounted}s</strong>
        </p>

        <button style={styles.button} onClick={() => this.toggleShow()}>
          {show ? "Hide Profile" : "Show Profile"}
        </button>

        {show && (
          <div style={styles.card}>
            <img src={person.imgSrc} alt={person.fullName} style={styles.image} />
            <h2 style={styles.name}>{person.fullName}</h2>
            <p style={styles.profession}>{person.profession}</p>
            <p style={styles.bio}>{person.bio}</p>
          </div>
        )}

      </div>
    );
  }
}

const styles = {
  page: {
  minHeight: "100vh",
  backgroundImage: `url(${fond})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: "40px 20px",
  color: "white",
},
  
  title: {
    fontSize: "36px",
    color: "gold",
    marginBottom: "10px",
  },
  timer: {
    fontSize: "16px",
    color: "#aaa",
    marginBottom: "20px",
  },
  button: {
    padding: "12px 32px",
    fontSize: "16px",
    backgroundColor: "gold",
    color: "#0d0d1a",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    marginBottom: "30px",
  },
  card: {
    backgroundColor: "#1a1a2e",
    border: "2px solid gold",
    borderRadius: "12px",
    padding: "24px",
    textAlign: "center",
    maxWidth: "360px",
    width: "100%",
  },
  image: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
    objectPosition: "top",
    borderRadius: "8px",
    marginBottom: "16px",
  },
  name: {
    fontSize: "22px",
    color: "gold",
    marginBottom: "6px",
  },
  profession: {
    fontSize: "14px",
    color: "#aaa",
    marginBottom: "12px",
    fontStyle: "italic",
  },
  bio: {
    fontSize: "14px",
    color: "#ddd",
    lineHeight: "1.6",
  },
};

export default App;
