import "../styles/Preview.css";
import defaultImage from "../assets/default.jpg";

export default function Preview({
  className = "",
  cardRef,
  name,
  role,
  bio,
  image,
  skills,
  loadProjects,
}) {
  return (
    <div className={`preview ${className}`.trim()}>
      <h1>Preview</h1>
      <div className="card" ref={cardRef}>
        <div className="info">
          <div className="img-container">
            <img src={image || defaultImage} alt="" />
          </div>
          <h2 className="name">{name}</h2>
          <h3 className="role">{role}</h3>
          <h4 className="bio">{bio}</h4>
        </div>
        <div className="skills">
          <h2>Skills</h2>
          <div className="skillsList">
            {skills.map((skill) => (
              <div className="skill" key={skill.id} id={skill.id}>
                {skill.skill}
              </div>
            ))}
          </div>
        </div>

        <div className="card-projects">
          <h2>Projects</h2>
          <div className="projects-list">
            {loadProjects.map((project) => {
              return (
                <div className="project-preview" key={project.id}>
                  <div className="project-name">{project.project}</div>
                  <a href={project.link} className="link">
                    {project.link}
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
