import React from "react";

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <h2>Hi, I'm a Web Developer</h2>
        <p>I build modern and responsive websites using React.</p>
        <button>View My Work</button>
      </section>

      {/* About */}
      <section className="about">
        <h2>About Me</h2>
        <p>
          I am a passionate developer skilled in building beautiful and
          functional web applications.
        </p>
        <img
          src="/Screenshot.png"
          alt="profile"
          className="about-img"
        />
      </section>

      {/* Projects */}
      <section className="projects">
        <h2>My Projects</h2>
        <div className="project-grid">
          <div className="card">
            <img src="/ic1.png" alt="project" />
            <h3>Project One</h3>
            <p>A simple project description.</p>
          </div>
          <div className="card">
            <img src="/Screen.png" alt="project" />
            <h3>Project Two</h3>
            <p>A simple project description.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;