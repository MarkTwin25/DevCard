import { useState, useRef } from "react";
import "./App.css";
import Editor from "./components/Editor";
import Header from "./components/Header";
import Preview from "./components/Preview";
import { v4 as uuidv4 } from "uuid";
import { toPng } from "html-to-image";
import { jsPDF } from "jspdf";

function App() {
  const [name, setName] = useState("John Doe");
  const [role, setRole] = useState("Software Developer");
  const [bio, setBio] = useState("");
  const [image, setImage] = useState("");
  const [skills, setSkills] = useState([{ skill: "React", id: 1 }]);
  const [currentSkill, setCurrentSkill] = useState("");
  const [projects, setProjects] = useState([
    { project: "Project example", id: "1", link: "https://google.com" },
  ]);

  const [currentTitleProject, setCurrentTitleProject] = useState("");
  const [currentLinkProject, setCurrentLinkProject] = useState("");
  const [errors, setErrors] = useState({
    title: { error: false, msg: "" },
    link: { error: false, msg: "" },
    skills: { error: false, msg: "" },
    name: { error: false, msg: "" },
    role: { error: false, msg: "" },
    bio: { error: false, msg: "" },
  });
  const [isEditing, setIsEditing] = useState({ edit: false, projectId: "" });
  const [loadProjects, setLoadProjects] = useState(projects);
  const [mobileView, setMobileView] = useState("Editor");

  const cardRef = useRef(null);

  function toggleMobileView() {
    setMobileView((prev) => (prev === "Editor" ? "Preview" : "Editor"));
  }

  function handleName(e) {
    setName(e.target.value);
    setErrors((prev) => ({ ...prev, name: { ...prev.name, error: false } }));
  }

  function handleRole(e) {
    setRole(e.target.value);
    setErrors((prev) => ({ ...prev, role: { ...prev.role, error: false } }));
  }

  function handleBio(e) {
    setBio(e.target.value);
    setErrors((prev) => ({ ...prev, bio: { ...prev.bio, error: false } }));
  }

  function handleImg(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (image.startsWith("blob:")) URL.revokeObjectURL(image);
    setImage(URL.createObjectURL(file));
  }

  function addSkill(skill) {
    const skillError = skill.trim() === "";

    setErrors({
      ...errors,
      skills: { error: skillError, msg: "This field cannot be empty" },
    });

    if (skillError) {
      return;
    }

    setSkills([...skills, { skill: skill.trim(), id: uuidv4() }]);
    setCurrentSkill("");
  }

  function deleteSkill(id) {
    const newSkills = skills.filter((skill) => skill.id != id);
    setSkills(newSkills);
  }

  function handleCurrentSkill(e) {
    setCurrentSkill(e.target.value);
    setErrors((prev) => ({
      ...prev,
      skills: { ...prev.skills, error: false },
    }));
  }

  function handleCurrentTitleProject(e) {
    setCurrentTitleProject(e.target.value);
    setErrors((prev) => ({ ...prev, title: { ...prev.title, error: false } }));
  }

  function handleCurrentLinkProject(e) {
    setCurrentLinkProject(e.target.value);
    setErrors((prev) => ({ ...prev, link: { ...prev.link, error: false } }));
  }

  function addProjectToStash() {
    const titleError = currentTitleProject.trim() === "";
    const linkError = currentLinkProject.trim() === "";

    setErrors({
      ...errors,
      title: { error: titleError, msg: "This field cannot be empty" },
      link: { error: linkError, msg: "This field cannot be empty" },
    });

    if (titleError || linkError) return;

    setProjects([
      ...projects,
      {
        project: currentTitleProject.trim(),
        link: currentLinkProject.trim(),
        id: uuidv4(),
      },
    ]);
    setCurrentTitleProject("");
    setCurrentLinkProject("");
  }

  function cleanProjects() {
    setProjects([]);
  }

  function removeProject(id) {
    if (isEditing.edit) {
      return;
    }
    setProjects(projects.filter((project) => project.id !== id));
  }

  function editProject(project) {
    setCurrentTitleProject(project.project);
    setCurrentLinkProject(project.link);
    setIsEditing({ edit: true, projectId: project.id });
    setErrors((prev) => ({ ...prev, title: { ...prev.title, error: false } }));
    setErrors((prev) => ({ ...prev, link: { ...prev.link, error: false } }));
  }

  function cancelingEdit() {
    setCurrentTitleProject("");
    setCurrentLinkProject("");
    setIsEditing({ edit: false, projectId: "" });
    setErrors((prev) => ({ ...prev, title: { ...prev.title, error: false } }));
    setErrors((prev) => ({ ...prev, link: { ...prev.link, error: false } }));
  }

  function savingEdit() {
    const titleError = currentTitleProject.trim() === "";
    const linkError = currentLinkProject.trim() === "";

    setErrors({
      ...errors,
      title: { error: titleError, msg: "This field cannot be empty" },
      link: { error: linkError, msg: "This field cannot be empty" },
    });

    if (titleError || linkError) return;

    const id = isEditing.projectId;
    const newProjects = projects.map((project) =>
      project.id === id
        ? {
            ...project,
            project: currentTitleProject.trim(),
            link: currentLinkProject.trim(),
          }
        : project,
    );

    setProjects(newProjects);
    setIsEditing({ edit: false, projectId: "" });
    setCurrentTitleProject("");
    setCurrentLinkProject("");
  }

  function loadProjectsFromEditor() {
    setLoadProjects(projects);
  }

  async function showCardOffscreen(card) {
    const preview = card.closest(".preview");
    let moved = false;
    let prev = null;

    if (preview && getComputedStyle(preview).display === "none") {
      prev = {
        display: preview.style.display,
        position: preview.style.position,
        left: preview.style.left,
        top: preview.style.top,
      };
      preview.style.display = "block";
      preview.style.position = "fixed";
      preview.style.left = "-99999px";
      preview.style.top = "0";
      moved = true;
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );
    }

    return () => {
      if (preview && moved) {
        preview.style.display = prev.display;
        preview.style.position = prev.position;
        preview.style.left = prev.left;
        preview.style.top = prev.top;
      }
    };
  }

  async function captureCard(card) {
    const restore = await showCardOffscreen(card);
    const prevMargin = card.style.margin;
    card.style.margin = "0";
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 3000)),
      ]);

      const options = {
        pixelRatio: 2,
        backgroundColor: "#0f182b",
      };

      try {
        return await toPng(card, options);
      } catch (error) {
        console.warn(
          "Capture with embedded fonts failed; retrying without fonts.",
          error,
        );
        return await toPng(card, { ...options, skipFonts: true });
      }
    } finally {
      card.style.margin = prevMargin;
      restore();
    }
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () =>
        reject(new Error("No se pudo leer la imagen generada para el PDF."));
      img.src = src;
    });
  }

  async function handleDownload() {
    const nameError = name.trim() === "";
    const roleError = role.trim() === "";
    const bioError = bio.trim() === "";

    setErrors({
      ...errors,
      name: { error: nameError, msg: "Name cannot be empty" },
      role: { error: roleError, msg: "Role cannot be empty" },
      bio: { error: bioError, msg: "Bio cannot be empty" },
    });

    if (nameError || roleError || bioError) {
      return;
    }

    const card = cardRef.current;
    if (!card) return;

    try {
      const dataUrl = await captureCard(card);
      const safeName =
        name.trim().replace(/\s+/g, "-").toLowerCase() || "devcard";

      const img = await loadImage(dataUrl);
      const width = img.naturalWidth;
      const height = img.naturalHeight;

      const pdf = new jsPDF({
        unit: "px",
        format: [width, height],
        orientation: width > height ? "landscape" : "portrait",
      });
      pdf.addImage(dataUrl, "PNG", 0, 0, width, height);

      const blob = pdf.output("blob");
      const filename = `${safeName}-card.pdf`;

      if (
        typeof navigator.share === "function" &&
        typeof File !== "undefined"
      ) {
        const file = new File([blob], filename, { type: "application/pdf" });
        if (!navigator.canShare || navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({ files: [file], title: filename });
            return;
          } catch (shareError) {
            if (shareError?.name === "AbortError") return;
            console.warn(
              "Native PDF sharing failed; falling back to download.",
              shareError,
            );
          }
        }
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      if (error?.name === "AbortError") return;
      console.error("No se pudo generar la descarga:", error);
      const message =
        error instanceof Error
          ? error.message
          : error?.type === "error"
            ? "Falló la carga de una imagen de la card. Prueba con otra imagen."
            : "Ocurrió un error inesperado al crear el PDF.";
      alert(`No se pudo generar la descarga: ${message}`);
    }
  }

  return (
    <>
      <Header
        handleDownload={handleDownload}
        toggleMobileView={toggleMobileView}
        mobileView={mobileView}
      />
      <div className="workspace">
        <div className="container workspace">
          <Editor
            className={mobileView === "Preview" ? "mobile-hidden" : ""}
            changeName={handleName}
            changeRole={handleRole}
            changeBio={handleBio}
            changeImg={handleImg}
            addSkill={addSkill}
            deleteSkill={deleteSkill}
            currentSkill={currentSkill}
            handleCurrentSkill={handleCurrentSkill}
            skills={skills}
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
          <Preview
            className={mobileView === "Editor" ? "mobile-hidden" : ""}
            name={name}
            role={role}
            bio={bio}
            image={image}
            skills={skills}
            loadProjects={loadProjects}
            cardRef={cardRef}
          />
        </div>
      </div>
    </>
  );
}

export default App;
