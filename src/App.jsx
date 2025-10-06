import React from "react";

function Header() {
  return (
    <header>
      <h1>Blog</h1>
      <nav>
        <a href="#blog">Blog</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

function About() {
  return (
    <div id="about">
      <h2>Jafna Traveler</h2>
      <p>Welcome to my travel blog!</p>
    </div>
  );
}

function Blog() {
  return (
    <div id="blog">
      <div>
        <h2>First Travel Blog</h2>
        <p>Exploring new places and cultures.</p>
      </div>
      <div>
        <h2>Another Adventure</h2>
        <p>Discovering hidden gems.</p>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer id="contact">
      <p>Contact: email@example.com</p>
      <a href="#">Instagram</a>
    </footer>
  );
}

function App() {
  return (
    <div>
      <Header />
      <main>
        <About />
        <Blog />
      </main>
      <Footer />
    </div>
  );
}
export default App