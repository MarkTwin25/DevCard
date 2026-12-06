import "../styles/Profile.css";

export default function Profile({
  changeName,
  changeRole,
  changeBio,
  changeImg,
  errors,
}) {
  return (
    <div className="profile-container">
      <h1>Basic Information</h1>
      <div className="column">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            maxLength={40}
            onChange={(e) => changeName(e)}
            placeholder="John Doe"
          />
          <span className={`error ${!errors.name.error ? "hidden" : ""}`}>
            {errors.name.msg}
          </span>
        </div>

        <div className="field">
          <label htmlFor="role">Role</label>
          <input
            type="text"
            id="role"
            maxLength={20}
            onChange={(e) => changeRole(e)}
            placeholder="Software Developer"
          />
          <span className={`error ${!errors.role.error ? "hidden" : ""}`}>
            {errors.role.msg}
          </span>
        </div>
      </div>

      <div className="field">
        <label htmlFor="bio">Bio</label>
        <textarea
          name="bio"
          id="bio"
          placeholder="Enter you Bio"
          onChange={(e) => changeBio(e)}
          rows={2}
        ></textarea>
        <span className={`error ${!errors.bio.error ? "hidden" : ""}`}>
          {errors.bio.msg}
        </span>
      </div>

      <div className="field">
        <label htmlFor="image-selector" className="upload-label">
          Image
        </label>
        <input
          type="file"
          name="image-selector"
          id="image-selector"
          accept="image/*"
          onChange={(e) => changeImg(e)}
        />
      </div>
    </div>
  );
}
