function App() {
  return (
    <div style={{
      background: "linear-gradient(to right, #141e30, #243b55)",
      color: "white",
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      fontFamily: "Arial"
    }}>
      
      <h1 style={{fontSize: "55px"}}>
        Reshu's CloudOps Portfolio 🚀
      </h1>

      <p style={{fontSize: "22px"}}>
        AWS | React | Cloud Engineer
      </p>

      <button style={{
        padding: "12px 25px",
        border: "none",
        borderRadius: "10px",
        backgroundColor: "#00adb5",
        color: "white",
        fontSize: "18px",
        cursor: "pointer",
        marginTop: "20px"
      }}>
        Contact Me
      </button>
<div style={{ marginTop: "30px", textAlign: "center" }}>
  <h2>Skills</h2>

  <div style={{
    display: "flex",
    gap: "15px",
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: "15px"
  }}>

    <span style={{
      backgroundColor: "#ffffff22",
      padding: "10px 20px",
      borderRadius: "20px"
    }}>
      AWS
    </span>

    <span style={{
      backgroundColor: "#ffffff22",
      padding: "10px 20px",
      borderRadius: "20px"
    }}>
      React
    </span>

    <span style={{
      backgroundColor: "#ffffff22",
      padding: "10px 20px",
      borderRadius: "20px"
    }}>
      Cloud
    </span>

    <span style={{
      backgroundColor: "#ffffff22",
      padding: "10px 20px",
      borderRadius: "20px"
    }}>
      DevOps
    </span>

  </div>
</div>
<div style={{ marginTop: "40px", textAlign: "center" }}>
  <h2>Projects</h2>

  <div style={{
    backgroundColor: "#ffffff15",
    padding: "20px",
    borderRadius: "15px",
    marginTop: "15px",
    width: "300px"
  }}>
    <h3>AWS Portfolio Website</h3>
    <p>Built using React and deployed with cloud technologies.</p>
  </div>
</div>
<div style={{ marginTop: "40px", textAlign: "center" }}>
  <h2>Connect With Me</h2>

  <div style={{
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "20px"
  }}>

    <a
      href="https://github.com/alishagusain54-stack"
      target="_blank"
      style={{
        textDecoration: "none",
        backgroundColor: "#000",
        color: "white",
        padding: "12px 20px",
        borderRadius: "10px"
      }}
    >
      GitHub
    </a>

    <a
      href="https://www.linkedin.com/in/reshu-gusain-7ba03928b/"
      target="_blank"
      style={{
        textDecoration: "none",
        backgroundColor: "#0077b5",
        color: "white",
        padding: "12px 20px",
        borderRadius: "10px"
      }}
    >
      LinkedIn
    </a>

  </div>
</div>
    </div>
  )
}

export default App;