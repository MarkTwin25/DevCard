import "../styles/Projects.css";
import { GoPlus } from "react-icons/go";
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

export default function Projects({
  projects,
  currentTitleProject,
  handleCurrentTitleProject,
  currentLinkProject,
  handleCurrentLinkProject,
  addProjectToStash,
  errors,
  cleanProjects,
  removeProject,
  editProject,
  isEditing,
  cancelingEdit,
  savingEdit,
  loadProjectsFromEditor,
}) {
  return (
    <div className="projects-container">
      <h1>Projects</h1>
      <div className="inputs">
        <div className="input">
          <input
            type="text"
            className="title"
            value={currentTitleProject}
            onChange={(e) => handleCurrentTitleProject(e)}
          />
          <span
            className={`error title-error ${!errors.title.error ? "hidden" : ""}`}
          >
            {errors.title.msg}
          </span>
        </div>
        <div className="input">
          <input
            type="text"
            className="link"
            value={currentLinkProject}
            onChange={(e) => handleCurrentLinkProject(e)}
          />
          <span
            className={`error link-error ${!errors.link.error ? "hidden" : ""}`}
          >
            {errors.link.msg}
          </span>
        </div>
      </div>
      {!isEditing.edit ? (
        <div className="controls">
          <div className="control-projects">
            <button
              onClick={() => {
                addProjectToStash();
              }}
              className="add"
            >
              {" "}
              <GoPlus /> Project
            </button>
          </div>
          <div className="push-projects">
            <button className="clean" onClick={() => cleanProjects()}>
              Clean
            </button>
            <button className="load" onClick={() => loadProjectsFromEditor()}>
              Load Projects
            </button>
          </div>
        </div>
      ) : (
        <div className="edit-controls">
          <button className="save" onClick={() => savingEdit()}>
            Save
          </button>
          <button className="cancel" onClick={() => cancelingEdit()}>
            Cancel
          </button>
        </div>
      )}

      {projects.length >= 1 && (
        <div className="projects">
          {projects.map((project) => (
            <div className="project" key={project.id} id={project.id}>
              <div className="title">
                <p>{project.project}</p>
              </div>
              <div className="project-controls">
                <FaEdit className="edit" onClick={() => editProject(project)} />
                <MdDeleteForever
                  className="delete"
                  onClick={() => removeProject(project.id)}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
