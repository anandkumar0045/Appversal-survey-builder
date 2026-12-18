
import React from "react";
import { LuImagePlus } from "react-icons/lu";

function ThankYouEditor({ data, onChange }) {
  const update = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  const handleImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowed = ["image/png", "image/jpeg", "image/gif"];

    if (!allowed.includes(file.type)) {
      alert("Please upload PNG, JPG or GIF image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be under 5 MB.");
      e.target.value = "";
      return;
    }

    if (data.image) URL.revokeObjectURL(data.image);

    update("image", URL.createObjectURL(file));
    update("imageName", file.name);
  };

  return (
    <div className="editor-card">
      <div className="card-heading">
        <div className="step-icon">03</div>
        <div>
          <h3>Thank You Page</h3>
          <p>Customize the final survey screen.</p>
        </div>
      </div>

      <div className="comments-toggle">
        <div>
          <strong>Enable Thank You Page</strong>
          <small>Show a completion screen after the survey.</small>
        </div>

        <label className="switch">
          <input
            type="checkbox"
            checked={data.enabled}
            onChange={(e) => update("enabled", e.target.checked)}
          />
          <span className="switch-slider" />
        </label>
      </div>

      {data.enabled && (
        <>
          <hr />

          <label>Upload Media</label>

          <label className="upload-area">
            <LuImagePlus size={25} />
            <strong>Click to upload image</strong>
            <small>PNG, JPG, JPEG or GIF · Maximum 5 MB</small>

            <input
              type="file"
              accept="image/png,image/jpeg,image/gif"
              onChange={handleImage}
              hidden
            />
          </label>

          {data.image && (
            <div className="uploaded-media">
              <img src={data.image} alt="Thank you media" />
              <span>{data.imageName}</span>
              <button
                type="button"
                onClick={() => {
                  URL.revokeObjectURL(data.image);
                  onChange({
                    ...data,
                    image: "",
                    imageName: ""
                  });
                }}
              >
                Remove
              </button>
            </div>
          )}

          <label className="mt-3">Thank You Title</label>
          <input
            className="form-control custom-input"
            value={data.title}
            onChange={(e) => update("title", e.target.value)}
          />

          <label className="mt-3">Thank You Description</label>
          <textarea
            className="form-control custom-input"
            rows="3"
            value={data.description}
            onChange={(e) => update("description", e.target.value)}
          />

          <label className="mt-3">CTA Button Text</label>
          <input
            className="form-control custom-input"
            value={data.buttonText}
            onChange={(e) => update("buttonText", e.target.value)}
          />

          <label className="mt-3">Redirect Type</label>
          <select
            className="form-select custom-input"
            value={data.redirectType}
            onChange={(e) => update("redirectType", e.target.value)}
          >
            <option value="none">No Redirect</option>
            <option value="url">External URL</option>
          </select>

          {data.redirectType === "url" && (
            <>
              <label className="mt-3">Redirect URL</label>
              <input
                type="url"
                className="form-control custom-input"
                placeholder="https://example.com"
                value={data.redirectUrl}
                onChange={(e) => update("redirectUrl", e.target.value)}
              />
            </>
          )}
        </>
      )}
    </div>
  );
}

export default ThankYouEditor;
