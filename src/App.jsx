import React from 'react'

export default function App() {
  return (
    <div className="container">
      <header className="header">
        <h1>Fayd Muhammed</h1>
        <p className="tagline">Aspiring Full-Stack Developer</p>
      </header>

      <main>
        <section className="card">
          <h2>About Me</h2>
          <p>
            Hi, I'm Fayd, a passionate learner currently exploring the world of web development. I'm building my skills in JavaScript, React, 
            and modern web technologies as part of my learning journey. I enjoy solving problems and creating clean UI experiences, and I'm excited to grow every day.
          </p>
        </section>

        <section className="card">
          <h2>Hobbies & Interests</h2>
          <ul>
            <li><strong>Coding:</strong> I love experimenting with new technologies and building projects that solve real problems.</li>
            <li><strong>Reading:</strong> I enjoy books that expand my thinking and creativity.</li>
            <li><strong>Gaming:</strong> I like strategy and open-world games that challenge my problem-solving skills.</li>
          </ul>
        </section>

        <section className="card">
          <h2>Skills</h2>
          <ul>
            <li>JavaScript (ES6+)</li>
            <li>React</li>
            <li>Problem Solving</li>
          </ul>
        </section>
      </main>

      <footer className="footer">
        <p>Made with ❤️ by Fayd Muhammed</p>
      </footer>
    </div>
  )
}
