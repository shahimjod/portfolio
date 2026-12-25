import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          I am a Software Developer at Teksilicon, driving the development of
          Orbit, a multi-tenant SaaS business operating system, while leading a
          small engineering team.
        </p>
        <p className="para">
          I design scalable architectures and deliver secure, end-to-end
          applications across backend, database and frontend, working with
          PostgreSQL, Row-Level Security, Java, Spring Boot, Next.js and
          TypeScript, with a strong focus on automated testing, code quality
          and CI/CD.
        </p>
        <p className="para">
          I also build AI-powered RAG applications that combine embeddings,
          vector search and LLMs into grounded, reliable answers.
        </p>
      </div>
    </div>
  );
};

export default About;
