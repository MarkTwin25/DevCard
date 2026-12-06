import "../styles/Skills.css";
import { GoPlus } from "react-icons/go";
import { FaXmark } from "react-icons/fa6";

export default function Skills({
  addSkill,
  deleteSkill,
  currentSkill,
  handleCurrentSkill,
  skills,
  errors,
}) {
  return (
    <div className="skills-container">
      <h1>Skills</h1>

      <div className="skill-input">
        <div className="input">
          <input
            type="text"
            value={currentSkill}
            onChange={(e) => {
              handleCurrentSkill(e);
            }}
          />
          <button
            onClick={() => {
              addSkill(currentSkill);
            }}
          >
            <GoPlus /> Skill
          </button>
        </div>
        <span className={`error ${!errors.skills.error ? "hidden" : ""}`}>
          {errors.skills.msg}
        </span>
      </div>
      <div className="skills">
        {skills.map((skill) => (
          <div className="skill" key={skill.id} id={skill.id}>
            {skill.skill}
            <FaXmark onClick={() => deleteSkill(skill.id)} className="x-icon" />
          </div>
        ))}
      </div>
    </div>
  );
}
