
import React from "react";
import { LuPlus, LuTrash2, LuMessageSquare } from "react-icons/lu";

function QuestionEditor({ question, index, onChange }) {
  const updateField = (field, value) => {
    onChange(index, { ...question, [field]: value });
  };

  const updateOption = (optionIndex, value) => {
    const updatedOptions = question.options.map((option, i) =>
      i === optionIndex ? value : option
    );

    updateField("options", updatedOptions);
  };

  const addOption = () => {
    updateField("options", [
      ...question.options,
      `Option ${question.options.length + 1}`
    ]);
  };

  const deleteOption = (optionIndex) => {
    if (question.options.length <= 2) return;

    updateField(
      "options",
      question.options.filter((_, i) => i !== optionIndex)
    );
  };

  return (
    <div className="editor-card">
      <div className="card-heading">
        <div className="step-icon">
          {String(index + 1).padStart(2, "0")}
        </div>

        <div>
          <h3>Question {index + 1}</h3>
          <p>Configure your question and response options.</p>
        </div>
      </div>

      <label>Question Title</label>

      <input
        className="form-control custom-input"
        value={question.title}
        onChange={(e) => updateField("title", e.target.value)}
        placeholder="Enter question title"
      />

      <label className="mt-3">Question Description</label>

      <textarea
        className="form-control custom-input"
        rows="3"
        value={question.description}
        onChange={(e) => updateField("description", e.target.value)}
        placeholder="Enter question description"
      />

      <div className="options-heading">
        <label>Answer Options</label>
        <span>{question.options.length} options</span>
      </div>

      {question.options.map((option, optionIndex) => (
        <div className="option-editor" key={optionIndex}>
          <span className="option-circle">○</span>

          <input
            className="form-control custom-input"
            value={option}
            onChange={(e) =>
              updateOption(optionIndex, e.target.value)
            }
          />

          <button
            type="button"
            className="delete-option"
            onClick={() => deleteOption(optionIndex)}
            disabled={question.options.length <= 2}
            title={
              question.options.length <= 2
                ? "At least 2 options are required"
                : "Delete option"
            }
          >
            <LuTrash2 />
          </button>
        </div>
      ))}

      <button
        type="button"
        className="add-option"
        onClick={addOption}
      >
        <LuPlus /> Add another option
      </button>

      <hr />

      <div className="comments-toggle">
        <div>
          <strong>
            <LuMessageSquare /> Additional Comments
          </strong>
          <small>Allow respondents to add extra comments.</small>
        </div>

        <label className="switch">
          <input
            type="checkbox"
            checked={question.allowComments}
            onChange={(e) =>
              updateField("allowComments", e.target.checked)
            }
          />
          <span className="switch-slider"></span>
        </label>
      </div>

      {question.allowComments && (
        <div className="mt-3">
          <label>Comments Placeholder</label>
          <input
            className="form-control custom-input"
            value={question.commentsPlaceholder}
            onChange={(e) =>
              updateField("commentsPlaceholder", e.target.value)
            }
            placeholder="Enter comments placeholder"
          />
        </div>
      )}

      <hr />

      <label>Submit Button Text</label>



{/* CONDITIONAL LOGIC */}

<hr />

<div className="card-heading">
  <div className="step-icon">↗</div>
  <div>
    <h3>Conditional Logic</h3>
    <p>Redirect respondents based on their answer.</p>
  </div>
</div>

<label>Enable Condition</label>

<select
  className="form-select custom-input"
  value={question.condition?.enabled ? "yes" : "no"}
  onChange={(e) =>
    updateField("condition", {
      ...question.condition,
      enabled: e.target.value === "yes"
    })
  }
>
  <option value="no">No condition</option>
  <option value="yes">Enable condition</option>
</select>

{question.condition?.enabled && (
  <>
    <label className="mt-3">When respondent selects</label>

    <select
      className="form-select custom-input"
      value={question.condition.option}
      onChange={(e) =>
        updateField("condition", {
          ...question.condition,
          option: e.target.value
        })
      }
    >
      {question.options.map((option, i) => (
        <option key={i} value={option}>{option}</option>
      ))}
    </select>

    <label className="mt-3">Redirect to</label>

    <select
      className="form-select custom-input"
      value={question.condition.target}
      onChange={(e) =>
        updateField("condition", {
          ...question.condition,
          target: e.target.value
        })
      }
    >
      <option value="next">Next question</option>
      <option value="thankyou">Thank You Page</option>
    </select>
  </>
)}


      <input
        className="form-control custom-input"
        value={question.buttonText}
        onChange={(e) => updateField("buttonText", e.target.value)}
        placeholder="Continue"
      />
    </div>
  );
}

export default QuestionEditor;
