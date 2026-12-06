import "../styles/Editor.css";
import Profile from "./Profile";
import Skills from "./Skills";
import Projects from "./Projects";

export default function Editor({
  className = "",
  changeName,
  changeRole,
  changeBio,
  changeImg,
  addSkill,
  deleteSkill,
  currentSkill,
  handleCurrentSkill,
  skills,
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
    <div className={`editor-container ${className}`.trim()}>
      <Profile
        changeName={changeName}
        changeRole={changeRole}
        changeBio={changeBio}
        changeImg={changeImg}
        errors={errors}
      />

      <Skills
        addSkill={addSkill}
        deleteSkill={deleteSkill}
        currentSkill={currentSkill}
        handleCurrentSkill={handleCurrentSkill}
        skills={skills}
        errors={errors}
      />

      <Projects
        projects={projects}
        currentTitleProject={currentTitleProject}
        handleCurrentTitleProject={handleCurrentTitleProject}
        currentLinkProject={currentLinkProject}
        handleCurrentLinkProject={handleCurrentLinkProject}
        addProjectToStash={addProjectToStash}
        errors={errors}
        cleanProjects={cleanProjects}
        removeProject={removeProject}
        editProject={editProject}
        isEditing={isEditing}
        cancelingEdit={cancelingEdit}
        savingEdit={savingEdit}
        loadProjectsFromEditor={loadProjectsFromEditor}
      />
    </div>
  );
}
