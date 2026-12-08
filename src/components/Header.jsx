import "../styles/Header.css";

export default function Header({
  handleDownload,
  toggleMobileView,
  mobileView,
}) {
  return (
    <header>
      <div className="container header">
        <h1>
          Dev<span>Card</span>
        </h1>
        <div className="buttons">
          <button className="preview-btn" onClick={() => toggleMobileView()}>
            {mobileView === "Editor" ? "Preview" : "Editor"}
          </button>
          <button className="download" onClick={() => handleDownload()}>
            Download
          </button>
        </div>
      </div>
    </header>
  );
}
