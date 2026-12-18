
import { useEffect, useMemo, useState } from "react";
import {
  LuLayers, LuFileText, LuChartBar, LuSettings, LuBell,
  LuChevronDown, LuEye, LuPalette, LuPlus, LuTrash2,
  LuSmartphone, LuX, LuCheck, LuArrowLeft, LuArrowRight,
  LuImagePlus, LuMonitor, LuCircleHelp, LuCopy
} from "react-icons/lu";

import { Lottie } from "lottie-react";

const BUILDER_STORAGE_KEY = "appversal-survey-builder-draft-v1";

function loadBuilderDraft() {
  try {
    const raw = localStorage.getItem(BUILDER_STORAGE_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== "object") return null;

    return {
      campaignName: typeof saved.campaignName === "string" ? saved.campaignName : "Customer Feedback Survey",
      questions: Array.isArray(saved.questions) && saved.questions.length ? saved.questions : null,
      thankYou: saved.thankYou && typeof saved.thankYou === "object" ? saved.thankYou : null,
      styles: saved.styles && typeof saved.styles === "object" ? saved.styles : null
    };
  } catch (error) {
    console.warn("AppVersal draft could not be restored:", error);
    return null;
  }
}

const makeQuestion = (index) => ({
  id: crypto.randomUUID(),
  title: index === 0 ? "How was your experience?" : "",
  description: index === 0
    ? "Please select the option that best describes your experience."
    : "",
  options: ["Excellent", "Good", "Average"],
  optionType: "radio",
  allowComments: false,
  commentsPlaceholder: "Write your comments...",
  buttonText: "Continue",
  condition: { enabled: false, option: "Excellent", target: "next" }
});

const defaultThankYou = {
  enabled: true,
  title: "Thank You!",
  description: "Your response has been submitted successfully.",
  buttonText: "Visit Website",
  redirectType: "none",
  redirectUrl: "",
  media: null
};

const defaultStyle = {
  background: "#ffffff",
  backdrop: "#101828",
  backdropOpacity: 45,
  radiusTL: 12,
  radiusTR: 12,
  radiusBL: 12,
  radiusBR: 12,
  delay: 0,

  titleColor: "#20243a",
  titleFont: "Inter",
  titleSize: 20,
  titleWeight: "700",
  titleStyle: "normal",
  titleAlign: "left",
  titleTop: 12,
  titleBottom: 12,
  titleLeft: 0,
  titleRight: 0,

  subtitleColor: "#858ba0",
  subtitleFont: "Inter",
  subtitleSize: 12,
  subtitleWeight: "400",
  subtitleStyle: "normal",
  subtitleAlign: "left",
  subtitleMarginTop: 0,
  subtitleMarginBottom: 14,
  subtitleMarginLeft: 0,
  subtitleMarginRight: 0,

  optionLayout: "radio",
  optionHeight: 44,
  bulletSpacing: 10,
  optionSpacing: 10,
  optionRadius: 9,

  selectedBorder: "#6657f5",
  selectedText: "#5142db",
  selectedBackground: "#f1efff",
  selectedBorderWidth: 1,

  unselectedBorder: "#e5e7ef",
  unselectedText: "#344054",
  unselectedBackground: "#ffffff",
  unselectedBorderWidth: 1,

  optionFont: "Inter",
  optionFontSize: 12,
  optionFontWeight: "500",
  optionFontStyle: "normal",
  optionAlign: "left",
  selectedFontStyle: "normal",
  unselectedFontStyle: "normal",
  selectedAlign: "left",
  unselectedAlign: "left",
  selectedFontWeight: "500",
  unselectedFontWeight: "500",
  selectedFontSize: 12,
  unselectedFontSize: 12,

  commentBorder: "#e5e7ef",
  commentText: "#344054",
  commentBackground: "#ffffff",
  commentBorderWidth: 1,
  commentFont: "Inter",
  commentFontSize: 12,
  commentFontWeight: "400",
  commentFontStyle: "normal",
  commentAlign: "left",
  commentMarginTop: 10,
  commentMarginBottom: 10,
  commentMarginLeft: 0,
  commentMarginRight: 0,

  buttonFullWidth: true,
  buttonBorder: "#6657f5",
  buttonText: "#ffffff",
  buttonBackground: "#6657f5",
  buttonFont: "Inter",
  buttonFontSize: 12,
  buttonFontStyle: "normal",
  buttonHeight: 46,
  buttonWidth: 100,
  buttonBorderWidth: 0,
  buttonRadiusTL: 9,
  buttonRadiusTR: 9,
  buttonRadiusBL: 9,
  buttonRadiusBR: 9,
  buttonAlign: "center",
  buttonMarginTop: 20,
  buttonMarginBottom: 0,
  buttonMarginLeft: 0,
  buttonMarginRight: 0,

  crossEnabled: true,
  crossStyle: "circle",
  crossColor: "#344054",
  crossFill: "#ffffff",
  crossStroke: "#e5e7ef",
  crossSize: 30,
  crossIcon: null,
  crossMarginTop: 0,
  crossMarginBottom: 0,
  crossMarginLeft: 0,
  crossMarginRight: 0,

  thankTitleColor: "#20243a",
  thankTitleSize: 23,
  thankSubtitleColor: "#858ba0",
  thankSubtitleSize: 12,
  thankImageWidth: 100,
  thankImageHeight: 150,
  thankTitleFont: "Inter",
  thankTitleStyle: "normal",
  thankTitleAlign: "center",
  thankTitleMarginTop: 10,
  thankTitleMarginBottom: 10,
  thankTitleMarginLeft: 0,
  thankTitleMarginRight: 0,
  thankSubtitleFont: "Inter",
  thankSubtitleStyle: "normal",
  thankSubtitleAlign: "center",
  thankSubtitleMarginTop: 0,
  thankSubtitleMarginBottom: 12,
  thankSubtitleMarginLeft: 0,
  thankSubtitleMarginRight: 0,
  thankImageMarginTop: 0,
  thankImageMarginBottom: 12,
  thankImageMarginLeft: 0,
  thankImageMarginRight: 0,
  thankButtonFullWidth: true,
  thankButtonBorder: "#6657f5",
  thankButtonText: "#ffffff",
  thankButtonBackground: "#6657f5",
  thankButtonFont: "Inter",
  thankButtonFontSize: 12,
  thankButtonFontStyle: "normal",
  thankButtonHeight: 46,
  thankButtonWidth: 100,
  thankButtonBorderWidth: 0,
  thankButtonRadiusTL: 9,
  thankButtonRadiusTR: 9,
  thankButtonRadiusBL: 9,
  thankButtonRadiusBR: 9,
  thankButtonAlign: "center",
  thankButtonMarginTop: 12,
  thankButtonMarginBottom: 0,
  thankButtonMarginLeft: 0,
  thankButtonMarginRight: 0
};

function Field({ label, children, hint }) {
  return (
    <div className="setting-field">
      <label>{label}</label>
      {children}
      {hint && <small>{hint}</small>}
    </div>
  );
}

function TextControl({ value, onChange, ...props }) {
  return (
    <input
      className="form-control custom-input"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      {...props}
    />
  );
}

function RangeControl({ label, value, onChange, min = 0, max = 100, unit = "" }) {
  return (
    <Field label={`${label} (${value}${unit})`}>
      <input
        type="range"
        className="form-range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </Field>
  );
}

function ColorControl({ label, value, onChange }) {
  return (
    <Field label={label}>
      <div className="color-control">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <span>{value.toUpperCase()}</span>
      </div>
    </Field>
  );
}

function SectionTitle({ number, title, description }) {
  return (
    <div className="card-heading">
      <div className="step-icon">{number}</div>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

function App() {
  const [initialDraft] = useState(() => loadBuilderDraft());
  const [saveStatus, setSaveStatus] = useState("All changes saved");

  const [activePage, setActivePage] = useState("builder");
  const [activeTab, setActiveTab] = useState("content");
  const [activeStyleSection, setActiveStyleSection] = useState("appearance");

  const [questions, setQuestions] = useState(() => initialDraft?.questions || [makeQuestion(0)]);
  const [thankYou, setThankYou] = useState(() => ({ ...defaultThankYou, ...(initialDraft?.thankYou || {}) }));
  const [styles, setStyles] = useState(() => ({ ...defaultStyle, ...(initialDraft?.styles || {}) }));

  const [previewIndex, setPreviewIndex] = useState(0);
  const [showThankYou, setShowThankYou] = useState(false);
  const [responses, setResponses] = useState({});
  const [comments, setComments] = useState({});
  const [showPreview, setShowPreview] = useState(true);
  const [previewDelayPassed, setPreviewDelayPassed] = useState(true);
  const [campaignName, setCampaignName] = useState(
    () => initialDraft?.campaignName || "Customer Feedback Survey"
  );

  useEffect(() => {
    setSaveStatus("Saving...");
    const timeoutId = window.setTimeout(() => {
      try {
        localStorage.setItem(BUILDER_STORAGE_KEY, JSON.stringify({
          campaignName,
          questions,
          thankYou,
          styles
        }));
        setSaveStatus("Saved");
      } catch (error) {
        console.error("AppVersal draft could not be saved:", error);
        setSaveStatus("Save failed");
      }
    }, 400);

    return () => window.clearTimeout(timeoutId);
  }, [campaignName, questions, thankYou, styles]);

  useEffect(() => {
    if (showThankYou || !styles.delay || styles.delay <= 0) {
      setPreviewDelayPassed(true);
      return undefined;
    }
    setPreviewDelayPassed(false);
    const timer = window.setTimeout(() => setPreviewDelayPassed(true), styles.delay * 1000);
    return () => window.clearTimeout(timer);
  }, [styles.delay, previewIndex, showThankYou]);

  const currentQuestion = questions[previewIndex];

  const updateStyle = (key, value) => {
    setStyles((prev) => ({ ...prev, [key]: value }));
  };

  const updateQuestion = (index, field, value) => {
    setQuestions((prev) => prev.map((q, i) =>
      i === index ? { ...q, [field]: value } : q
    ));
  };

  const updateCount = (value) => {
    const count = Math.max(1, Math.min(50, Number(value) || 1));

    setQuestions((prev) => {
      if (count < prev.length) return prev.slice(0, count);

      return [
        ...prev,
        ...Array.from(
          { length: count - prev.length },
          (_, i) => makeQuestion(prev.length + i)
        )
      ];
    });

    setPreviewIndex((prev) => Math.min(prev, count - 1));
    setShowThankYou(false);
  };

  const deleteQuestion = (index) => {
    if (questions.length <= 1) {
      alert("At least one survey question is required.");
      return;
    }

    const confirmed = window.confirm(`Delete Question ${index + 1}? This action cannot be undone.`);
    if (!confirmed) return;

    setQuestions((prev) => prev.filter((_, i) => i !== index));

    const shiftIndexedState = (state) => Object.fromEntries(
      Object.entries(state).reduce((entries, [key, value]) => {
        const oldIndex = Number(key);
        if (!Number.isInteger(oldIndex) || oldIndex === index) return entries;
        entries.push([String(oldIndex > index ? oldIndex - 1 : oldIndex), value]);
        return entries;
      }, [])
    );

    setResponses((prev) => shiftIndexedState(prev));
    setComments((prev) => shiftIndexedState(prev));
    setPreviewIndex((prev) => {
      if (prev === index) return Math.max(0, Math.min(index, questions.length - 2));
      return prev > index ? prev - 1 : prev;
    });
    setShowThankYou(false);
  };

  const addOption = (index) => {
    const q = questions[index];
    updateQuestion(index, "options", [
      ...q.options,
      `Option ${q.options.length + 1}`
    ]);
  };

  const updateOption = (index, optionIndex, value) => {
    const options = [...questions[index].options];
    options[optionIndex] = value;
    updateQuestion(index, "options", options);
  };

  const deleteOption = (index, optionIndex) => {
    const q = questions[index];
    if (q.options.length <= 2) return;

    const deleted = q.options[optionIndex];
    const options = q.options.filter((_, i) => i !== optionIndex);

    updateQuestion(index, "options", options);

    if (q.condition?.option === deleted) {
      updateQuestion(index, "condition", {
        ...q.condition,
        option: options[0]
      });
    }
  };

  const selectAnswer = (value) => {
    setResponses((prev) => ({ ...prev, [previewIndex]: value }));
  };

  const uploadMedia = (file) => {
    if (!file) return;

    const validImage = ["image/png", "image/jpeg", "image/gif"];
    const isLottie = file.name.toLowerCase().endsWith(".json");

    if (!validImage.includes(file.type) && !isLottie) {
      alert("Please select PNG, JPG, JPEG, GIF or Lottie JSON.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Maximum media size is 5 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      let media;

      if (isLottie) {
        try {
          media = {
            type: "lottie",
            name: file.name,
            data: JSON.parse(reader.result)
          };
        } catch {
          alert("Invalid Lottie JSON file.");
          return;
        }
      } else {
        media = {
          type: "image",
          name: file.name,
          data: reader.result
        };
      }

      setThankYou((prev) => ({ ...prev, media }));
    };

    reader.readAsDataURL(file);
  };

  const uploadCrossIcon = (file) => {
    if (!file) return;
    const allowed = ["image/png", "image/jpeg", "image/gif", "image/webp"];
    if (!allowed.includes(file.type)) {
      alert("Please upload a PNG, JPG, GIF or WEBP icon.");
      return;
    }
    if (file.size > 1024 * 1024) {
      alert("Cross icon must be smaller than 1 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => updateStyle("crossIcon", reader.result);
    reader.readAsDataURL(file);
  };

  const nextPreview = () => {
    if (!currentQuestion) return;

    const answer = responses[previewIndex];
    const hasAnswer = Array.isArray(answer) ? answer.length > 0 : Boolean(answer);

    if (!hasAnswer) {
      alert("Please select an answer before continuing.");
      return;
    }

    if (currentQuestion.condition?.enabled) {
      const condition = currentQuestion.condition;

      const conditionMatched = Array.isArray(answer)
        ? answer.includes(condition.option)
        : answer === condition.option;

      if (conditionMatched) {
        if (condition.target === "thankyou") {
          if (thankYou.enabled) setShowThankYou(true);
          else alert("Thank You page is disabled.");
          return;
        }

        if (condition.target === "next") {
          if (previewIndex < questions.length - 1) {
            setPreviewIndex(previewIndex + 1);
            return;
          }

          if (thankYou.enabled) setShowThankYou(true);
          else alert("Survey completed.");
          return;
        }
      }
    }

    if (previewIndex < questions.length - 1) {
      setPreviewIndex(previewIndex + 1);
    } else if (thankYou.enabled) {
      setShowThankYou(true);
    } else {
      alert("Survey completed successfully!");
    }
  };

  const resetPreview = () => {
    setPreviewIndex(0);
    setResponses({});
    setComments({});
    setShowThankYou(false);
  };

  const updateThankYou = (key, value) => {
    setThankYou((prev) => ({ ...prev, [key]: value }));
  };

  const styleSections = [
    ["appearance", "Appearance", LuPalette],
    ["title", "Question Title", LuFileText],
    ["subtitle", "Subtitle", LuFileText],
    ["options", "Option List", LuLayers],
    ["selected", "Selected Option", LuCheck],
    ["unselected", "Unselected Option", LuCircleHelp],
    ["comments", "Additional Comments", LuFileText],
    ["button", "CTA Button", LuArrowRight],
    ["cross", "Cross Button", LuX],
    ["thankyou", "Thank You Page", LuCheck]
  ];

  const previewStyle = useMemo(() => ({
    background: styles.background,
    borderRadius: `${styles.radiusTL}px ${styles.radiusTR}px ${styles.radiusBR}px ${styles.radiusBL}px`
  }), [styles]);

  const buttonStyle = {
    width: styles.buttonFullWidth ? "100%" : `${styles.buttonWidth}%`,
    height: `${styles.buttonHeight}px`,
    background: styles.buttonBackground,
    color: styles.buttonText,
    border: `${styles.buttonBorderWidth}px solid ${styles.buttonBorder}`,
    borderRadius: `${styles.buttonRadiusTL}px ${styles.buttonRadiusTR}px ${styles.buttonRadiusBR}px ${styles.buttonRadiusBL}px`,
    fontFamily: styles.buttonFont,
    fontSize: `${styles.buttonFontSize}px`,
    fontStyle: styles.buttonFontStyle === "italic" ? "italic" : "normal",
    textDecoration: styles.buttonFontStyle === "underline" ? "underline" : "none",
    marginTop: `${styles.buttonMarginTop}px`,
    marginBottom: `${styles.buttonMarginBottom}px`,
    marginLeft: `${styles.buttonMarginLeft}px`,
    marginRight: `${styles.buttonMarginRight}px`,
    alignSelf: styles.buttonAlign === "center" ? "center" : styles.buttonAlign === "right" ? "flex-end" : "flex-start"
  };

  const thankYouButtonStyle = {
    width: styles.thankButtonFullWidth ? "100%" : `${styles.thankButtonWidth}%`,
    height: `${styles.thankButtonHeight}px`,
    background: styles.thankButtonBackground,
    color: styles.thankButtonText,
    border: `${styles.thankButtonBorderWidth}px solid ${styles.thankButtonBorder}`,
    borderRadius: `${styles.thankButtonRadiusTL}px ${styles.thankButtonRadiusTR}px ${styles.thankButtonRadiusBR}px ${styles.thankButtonRadiusBL}px`,
    fontFamily: styles.thankButtonFont,
    fontSize: `${styles.thankButtonFontSize}px`,
    fontStyle: styles.thankButtonFontStyle === "italic" ? "italic" : "normal",
    textDecoration: styles.thankButtonFontStyle === "underline" ? "underline" : "none",
    marginTop: `${styles.thankButtonMarginTop}px`,
    marginBottom: `${styles.thankButtonMarginBottom}px`,
    marginLeft: `${styles.thankButtonMarginLeft}px`,
    marginRight: `${styles.thankButtonMarginRight}px`,
    alignSelf: styles.thankButtonAlign === "center" ? "center" : styles.thankButtonAlign === "right" ? "flex-end" : "flex-start"
  };

  const titleStyle = {
    color: styles.titleColor,
    fontFamily: styles.titleFont,
    fontSize: `${styles.titleSize}px`,
    fontWeight: styles.titleWeight,
    fontStyle: styles.titleStyle === "italic" ? "italic" : "normal",
    textDecoration: styles.titleStyle === "underline" ? "underline" : "none",
    textAlign: styles.titleAlign,
    marginTop: `${styles.titleTop}px`,
    marginBottom: `${styles.titleBottom}px`,
    marginLeft: `${styles.titleLeft}px`,
    marginRight: `${styles.titleRight}px`
  };

  const optionStyle = (option, isSelected) => ({
    minHeight: `${styles.optionHeight}px`,
    borderRadius: `${styles.optionRadius}px`,
    border: `${isSelected ? styles.selectedBorderWidth : styles.unselectedBorderWidth}px solid ${isSelected ? styles.selectedBorder : styles.unselectedBorder}`,
    color: isSelected ? styles.selectedText : styles.unselectedText,
    background: isSelected ? styles.selectedBackground : styles.unselectedBackground,
    fontFamily: styles.optionFont,
    fontSize: `${isSelected ? styles.selectedFontSize : styles.unselectedFontSize}px`,
    fontWeight: isSelected ? styles.selectedFontWeight : styles.unselectedFontWeight,
    fontStyle: (isSelected ? styles.selectedFontStyle : styles.unselectedFontStyle) === "italic" ? "italic" : "normal",
    textDecoration: (isSelected ? styles.selectedFontStyle : styles.unselectedFontStyle) === "underline" ? "underline" : "none",
    textAlign: isSelected ? styles.selectedAlign : styles.unselectedAlign,
    marginBottom: `${styles.optionSpacing}px`,
    gap: `${styles.bulletSpacing}px`
  });

  const renderThankYouMedia = () => {
    if (!thankYou.media) return null;

    if (thankYou.media.type === "lottie") {
      return (
        <div className="thankyou-media" style={{
          width: `${styles.thankImageWidth}%`,
          maxHeight: `${styles.thankImageHeight}px`,
          marginTop: `${styles.thankImageMarginTop}px`,
          marginBottom: `${styles.thankImageMarginBottom}px`,
          marginLeft: `${styles.thankImageMarginLeft}px`,
          marginRight: `${styles.thankImageMarginRight}px`
        }}>
          <Lottie animationData={thankYou.media.data} loop />
        </div>
      );
    }

    return (
      <img
        className="thankyou-media"
        src={thankYou.media.data}
        alt="Thank you"
        style={{
          width: `${styles.thankImageWidth}%`,
          maxHeight: `${styles.thankImageHeight}px`,
          marginTop: `${styles.thankImageMarginTop}px`,
          marginBottom: `${styles.thankImageMarginBottom}px`,
          marginLeft: `${styles.thankImageMarginLeft}px`,
          marginRight: `${styles.thankImageMarginRight}px`
        }}
      />
    );
  };

  const renderContentEditor = () => (
    <>
      <div className="section-heading">
        <div>
          <h2>Content Editor</h2>
          <p>Build and manage your survey experience.</p>
        </div>
      </div>

      <div className="editor-card">
        <SectionTitle
          number="01"
          title="Introduction"
          description="Configure your survey structure."
        />

        <Field label="Campaign Name">
          <TextControl
            value={campaignName}
            onChange={setCampaignName}
          />
        </Field>

        <Field label="Number of Survey Pages">
          <input
            type="number"
            min="1"
            max="50"
            className="form-control custom-input"
            value={questions.length}
            onChange={(e) => updateCount(e.target.value)}
          />
        </Field>

        <div className="question-count">
          <strong>{questions.length}</strong>
          <span>Survey questions generated</span>
        </div>
      </div>

      <div className="section-heading">
        <div>
          <h2>Survey Questions</h2>
          <p>Configure each question independently.</p>
        </div>
      </div>

      {questions.map((q, index) => (
        <div key={q.id}>
          <div className="question-toolbar">
            <span>QUESTION {String(index + 1).padStart(2, "0")}</span>
            <button
              className={previewIndex === index && !showThankYou ? "preview-select active" : "preview-select"}
              onClick={() => {
                setPreviewIndex(index);
                setShowThankYou(false);
              }}
            >
              <LuEye /> Preview
            </button>
          </div>

          <div className="editor-card">
            <div className="card-heading">
              <div className="step-icon">{String(index + 1).padStart(2, "0")}</div>
              <div>
                <h3>Question {index + 1}</h3>
                <p>Question content and response settings.</p>
              </div>
              <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
                <button
                  className="duplicate-button"
                  title="Duplicate question"
                  aria-label={`Duplicate Question ${index + 1}`}
                  onClick={() => {
                    const copy = {
                      ...q,
                      id: crypto.randomUUID(),
                      options: [...q.options],
                      condition: { ...q.condition }
                    };
                    setQuestions((prev) => [
                      ...prev.slice(0, index + 1),
                      copy,
                      ...prev.slice(index + 1)
                    ]);
                  }}
                >
                  <LuCopy />
                </button>
                <button
                  className="delete-option"
                  style={{ flexShrink: 0, cursor: questions.length <= 1 ? "not-allowed" : "pointer", opacity: questions.length <= 1 ? 0.45 : 1 }}
                  title={questions.length <= 1 ? "At least one question is required" : "Delete question"}
                  aria-label={`Delete Question ${index + 1}`}
                  disabled={questions.length <= 1}
                  onClick={() => deleteQuestion(index)}
                >
                  <LuTrash2 />
                </button>
              </div>
            </div>

            <Field label="Question Title">
              <TextControl
                value={q.title}
                placeholder="Enter your question"
                onChange={(v) => updateQuestion(index, "title", v)}
              />
            </Field>

            <Field label="Question Description">
              <textarea
                rows="3"
                className="form-control custom-input"
                value={q.description}
                placeholder="Add a helpful description..."
                onChange={(e) => updateQuestion(index, "description", e.target.value)}
              />
            </Field>

            <div className="options-heading">
              <label>Answer Options</label>
              <span>{q.options.length} options</span>
            </div>

            {q.options.map((option, optionIndex) => (
              <div className="option-editor" key={optionIndex}>
                <span className="option-circle">{optionIndex + 1}</span>
                <input
                  className="form-control custom-input"
                  value={option}
                  onChange={(e) => updateOption(index, optionIndex, e.target.value)}
                />
                <button
                  className="delete-option"
                  disabled={q.options.length <= 2}
                  onClick={() => deleteOption(index, optionIndex)}
                  title="Delete option"
                >
                  <LuTrash2 />
                </button>
              </div>
            ))}

            <button className="add-option" onClick={() => addOption(index)}>
              <LuPlus /> Add another option
            </button>

            <Field label="Option Type">
              <select
                className="form-select custom-input"
                value={q.optionType}
                onChange={(e) => updateQuestion(index, "optionType", e.target.value)}
              >
                <option value="radio">Radio Style</option>
                <option value="checkbox">Checkbox Style</option>
                <option value="filled">Filled Option</option>
              </select>
            </Field>

            <hr />

            <div className="comments-toggle">
              <div>
                <strong>Additional Comments</strong>
                <small>Allow respondents to add extra comments.</small>
              </div>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={q.allowComments}
                  onChange={(e) => updateQuestion(index, "allowComments", e.target.checked)}
                />
                <span className="switch-slider" />
              </label>
            </div>

            {q.allowComments && (
              <Field label="Comments Placeholder">
                <TextControl
                  value={q.commentsPlaceholder}
                  onChange={(v) => updateQuestion(index, "commentsPlaceholder", v)}
                />
              </Field>
            )}

            <hr />

            <Field label="Submit Button Text">
              <TextControl
                value={q.buttonText}
                onChange={(v) => updateQuestion(index, "buttonText", v)}
              />
            </Field>

            <hr />

            <SectionTitle
              number="↗"
              title="Conditional Logic"
              description="Redirect respondents based on their selection."
            />

            <div className="comments-toggle">
              <div>
                <strong>Enable Condition</strong>
                <small>Configure a conditional redirect.</small>
              </div>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={q.condition.enabled}
                  onChange={(e) => updateQuestion(index, "condition", {
                    ...q.condition,
                    enabled: e.target.checked
                  })}
                />
                <span className="switch-slider" />
              </label>
            </div>

            {q.condition.enabled && (
              <>
                <Field label="When respondent selects">
                  <select
                    className="form-select custom-input"
                    value={q.condition.option}
                    onChange={(e) => updateQuestion(index, "condition", {
                      ...q.condition,
                      option: e.target.value
                    })}
                  >
                    {q.options.map((option, i) => (
                      <option key={i} value={option}>{option}</option>
                    ))}
                  </select>
                </Field>

                <Field label="Redirect To">
                  <select
                    className="form-select custom-input"
                    value={q.condition.target}
                    onChange={(e) => updateQuestion(index, "condition", {
                      ...q.condition,
                      target: e.target.value
                    })}
                  >
                    <option value="next">Next Question</option>
                    <option value="thankyou">Thank You Page</option>
                  </select>
                </Field>
              </>
            )}
          </div>
        </div>
      ))}

      <button
        className="add-page-button"
        disabled={questions.length >= 50}
        onClick={() => updateCount(questions.length + 1)}
      >
        <LuPlus /> Add Survey Page
      </button>

      <div className="editor-card">
        <SectionTitle
          number="03"
          title="Thank You Page"
          description="Configure the final survey screen."
        />

        <div className="comments-toggle">
          <div>
            <strong>Enable Thank You Page</strong>
            <small>Display after survey completion.</small>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={thankYou.enabled}
              onChange={(e) => updateThankYou("enabled", e.target.checked)}
            />
            <span className="switch-slider" />
          </label>
        </div>

        {thankYou.enabled && (
          <>
            <Field label="Upload Media">
              <label className="upload-area">
                <LuImagePlus size={26} />
                <strong>Click to upload media</strong>
                <small>PNG, JPG, JPEG, GIF, Lottie JSON · Max 5 MB</small>
                <input
                  hidden
                  type="file"
                  accept="image/png,image/jpeg,image/gif,.json,application/json"
                  onChange={(e) => uploadMedia(e.target.files?.[0])}
                />
              </label>
              {thankYou.media && (
                <div className="uploaded-media">
                  <span>{thankYou.media.name}</span>
                  <button onClick={() => updateThankYou("media", null)}>Remove</button>
                </div>
              )}
            </Field>

            <Field label="Thank You Title">
              <TextControl value={thankYou.title} onChange={(v) => updateThankYou("title", v)} />
            </Field>

            <Field label="Thank You Description">
              <textarea
                className="form-control custom-input"
                rows="3"
                value={thankYou.description}
                onChange={(e) => updateThankYou("description", e.target.value)}
              />
            </Field>

            <Field label="CTA Button Text">
              <TextControl value={thankYou.buttonText} onChange={(v) => updateThankYou("buttonText", v)} />
            </Field>

            <Field label="Redirect Type">
              <select
                className="form-select custom-input"
                value={thankYou.redirectType}
                onChange={(e) => updateThankYou("redirectType", e.target.value)}
              >
                <option value="none">No Redirect</option>
                <option value="url">External URL</option>
              </select>
            </Field>

            {thankYou.redirectType === "url" && (
              <Field label="Redirect URL">
                <TextControl
                  type="url"
                  placeholder="https://example.com"
                  value={thankYou.redirectUrl}
                  onChange={(v) => updateThankYou("redirectUrl", v)}
                />
              </Field>
            )}
          </>
        )}

        <button
          className="preview-select"
          onClick={() => setShowThankYou(true)}
          disabled={!thankYou.enabled}
        >
          <LuEye /> Preview Thank You Page
        </button>
      </div>
    </>
  );

  const renderStyleEditor = () => {
    const selectedSection = styleSections.find(([id]) => id === activeStyleSection);

    const range = (label, key, min, max, unit = "") => (
      <RangeControl
        label={label}
        value={styles[key]}
        min={min}
        max={max}
        unit={unit}
        onChange={(v) => updateStyle(key, v)}
      />
    );

    const color = (label, key) => (
      <ColorControl label={label} value={styles[key]} onChange={(v) => updateStyle(key, v)} />
    );

    const select = (label, key, options) => (
      <Field label={label}>
        <select
          className="form-select custom-input"
          value={styles[key]}
          onChange={(e) => updateStyle(key, e.target.value)}
        >
          {options.map(([value, text]) => (
            <option key={value} value={value}>{text}</option>
          ))}
        </select>
      </Field>
    );

    const toggle = (label, key) => (
      <div className="comments-toggle">
        <strong>{label}</strong>
        <label className="switch">
          <input
            type="checkbox"
            checked={styles[key]}
            onChange={(e) => updateStyle(key, e.target.checked)}
          />
          <span className="switch-slider" />
        </label>
      </div>
    );

    return (
      <div className="styling-workspace">
        <div className="section-heading">
          <h2>Styling Editor</h2>
          <p>Customize every detail of your survey design.</p>
        </div>

        <div className="style-navigation">
          {styleSections.map(([id, label, Icon]) => (
            <button
              key={id}
              className={activeStyleSection === id ? "style-nav-item active" : "style-nav-item"}
              onClick={() => setActiveStyleSection(id)}
            >
              <Icon /> {label}
            </button>
          ))}
        </div>

        <div className="editor-card style-card">
          <div className="card-heading">
            <div className="step-icon"><LuPalette /></div>
            <div>
              <h3>{selectedSection?.[1]}</h3>
              <p>Adjust the appearance of your survey.</p>
            </div>
          </div>

          {activeStyleSection === "appearance" && (
            <>
              {color("Background Color", "background")}
              {color("Backdrop Color", "backdrop")}
              {range("Backdrop Opacity", "backdropOpacity", 0, 100, "%")}
              {range("Display Delay", "delay", 0, 30, "s")}
              <h4 className="settings-subheading">Corner Radius</h4>
              {range("Top Left", "radiusTL", 0, 40, "px")}
              {range("Top Right", "radiusTR", 0, 40, "px")}
              {range("Bottom Left", "radiusBL", 0, 40, "px")}
              {range("Bottom Right", "radiusBR", 0, 40, "px")}
            </>
          )}

          {activeStyleSection === "title" && (
            <>
              {color("Text Color", "titleColor")}
              {select("Font Family", "titleFont", [["Inter","Inter"],["Arial","Arial"],["Georgia","Georgia"],["Verdana","Verdana"],["Roboto","Roboto"]])}
              {range("Font Size", "titleSize", 10, 40, "px")}
              {select("Font Weight", "titleWeight", [["400","Regular"],["500","Medium"],["600","Semi Bold"],["700","Bold"],["800","Extra Bold"]])}
              {select("Font Style", "titleStyle", [["normal","Normal"],["italic","Italic"],["underline","Underline"]])}
              {select("Alignment", "titleAlign", [["left","Left"],["center","Center"],["right","Right"]])}
              {range("Margin Top", "titleTop", 0, 60, "px")}
              {range("Margin Bottom", "titleBottom", 0, 60, "px")}
              {range("Margin Left", "titleLeft", 0, 40, "px")}
              {range("Margin Right", "titleRight", 0, 40, "px")}
            </>
          )}

          {activeStyleSection === "subtitle" && (
            <>
              {color("Subtitle Color", "subtitleColor")}
              {select("Font Family", "subtitleFont", [["Inter","Inter"],["Arial","Arial"],["Georgia","Georgia"],["Verdana","Verdana"]])}
              {range("Font Size", "subtitleSize", 8, 25, "px")}
              {select("Weight", "subtitleWeight", [["400","Regular"],["500","Medium"],["600","Semi Bold"],["700","Bold"]])}
              {select("Font Style", "subtitleStyle", [["normal","Normal"],["italic","Italic"]])}
              {select("Alignment", "subtitleAlign", [["left","Left"],["center","Center"],["right","Right"]])}
              {range("Margin Top", "subtitleMarginTop", 0, 50, "px")}
              {range("Margin Bottom", "subtitleMarginBottom", 0, 50, "px")}
              {range("Margin Left", "subtitleMarginLeft", 0, 40, "px")}
              {range("Margin Right", "subtitleMarginRight", 0, 40, "px")}
            </>
          )}

          {activeStyleSection === "options" && (
            <>
              {select("Option Layout", "optionLayout", [["radio","Radio Style"],["checkbox","Checkbox Style"],["filled","Filled Option"],["alternative","Alternative Layout"]])}
              {select("Option Font Family", "optionFont", [["Inter","Inter"],["Arial","Arial"],["Georgia","Georgia"],["Verdana","Verdana"],["Roboto","Roboto"]])}
              {range("Option Height", "optionHeight", 30, 90, "px")}
              {range("Bullet Spacing", "bulletSpacing", 0, 30, "px")}
              {range("Option Spacing", "optionSpacing", 0, 30, "px")}
              {range("Corner Radius", "optionRadius", 0, 30, "px")}
            </>
          )}

          {activeStyleSection === "selected" && (
            <>
              {color("Border Color", "selectedBorder")}
              {color("Text Color", "selectedText")}
              {color("Background Color", "selectedBackground")}
              {range("Border Width", "selectedBorderWidth", 0, 5, "px")}
              {select("Font Weight", "selectedFontWeight", [["400","Regular"],["500","Medium"],["600","Semi Bold"],["700","Bold"]])}
              {select("Font Style", "selectedFontStyle", [["normal","Normal"],["italic","Italic"],["underline","Underline"]])}
              {select("Alignment", "selectedAlign", [["left","Left"],["center","Center"],["right","Right"]])}
              {range("Font Size", "selectedFontSize", 8, 22, "px")}
            </>
          )}

          {activeStyleSection === "unselected" && (
            <>
              {color("Border Color", "unselectedBorder")}
              {color("Text Color", "unselectedText")}
              {color("Background Color", "unselectedBackground")}
              {range("Border Width", "unselectedBorderWidth", 0, 5, "px")}
              {select("Font Weight", "unselectedFontWeight", [["400","Regular"],["500","Medium"],["600","Semi Bold"],["700","Bold"]])}
              {select("Font Style", "unselectedFontStyle", [["normal","Normal"],["italic","Italic"],["underline","Underline"]])}
              {select("Alignment", "unselectedAlign", [["left","Left"],["center","Center"],["right","Right"]])}
              {range("Font Size", "unselectedFontSize", 8, 22, "px")}
            </>
          )}

          {activeStyleSection === "comments" && (
            <>
              {color("Border Color", "commentBorder")}
              {color("Text Color", "commentText")}
              {color("Background Color", "commentBackground")}
              {select("Font Family", "commentFont", [["Inter","Inter"],["Arial","Arial"],["Georgia","Georgia"],["Verdana","Verdana"],["Roboto","Roboto"]])}
              {range("Border Width", "commentBorderWidth", 0, 5, "px")}
              {range("Font Size", "commentFontSize", 8, 22, "px")}
              {select("Font Weight", "commentFontWeight", [["400","Regular"],["500","Medium"],["600","Semi Bold"],["700","Bold"]])}
              {select("Font Style", "commentFontStyle", [["normal","Normal"],["italic","Italic"]])}
              {select("Alignment", "commentAlign", [["left","Left"],["center","Center"],["right","Right"]])}
              {range("Margin Top", "commentMarginTop", 0, 50, "px")}
              {range("Margin Bottom", "commentMarginBottom", 0, 50, "px")}
              {range("Margin Left", "commentMarginLeft", 0, 40, "px")}
              {range("Margin Right", "commentMarginRight", 0, 40, "px")}
            </>
          )}

          {activeStyleSection === "button" && (
            <>
              {toggle("Occupy Full Width", "buttonFullWidth")}
              {color("Border Color", "buttonBorder")}
              {color("Text Color", "buttonText")}
              {color("Background Color", "buttonBackground")}
              {select("Font Family", "buttonFont", [["Inter","Inter"],["Arial","Arial"],["Georgia","Georgia"],["Verdana","Verdana"]])}
              {range("Font Size", "buttonFontSize", 8, 24, "px")}
              {select("Font Style", "buttonFontStyle", [["normal","Normal"],["italic","Italic"],["underline","Underline"]])}
              {range("Height", "buttonHeight", 30, 80, "px")}
              {!styles.buttonFullWidth && range("Width", "buttonWidth", 20, 100, "%")}
              {range("Border Width", "buttonBorderWidth", 0, 5, "px")}
              {range("Corner TL", "buttonRadiusTL", 0, 30, "px")}
              {range("Corner TR", "buttonRadiusTR", 0, 30, "px")}
              {range("Corner BL", "buttonRadiusBL", 0, 30, "px")}
              {range("Corner BR", "buttonRadiusBR", 0, 30, "px")}
              {select("Alignment", "buttonAlign", [["left","Left"],["center","Center"],["right","Right"]])}
              {range("Top Margin", "buttonMarginTop", 0, 60, "px")}
              {range("Bottom Margin", "buttonMarginBottom", 0, 60, "px")}
              {range("Left Margin", "buttonMarginLeft", 0, 40, "px")}
              {range("Right Margin", "buttonMarginRight", 0, 40, "px")}
            </>
          )}

          {activeStyleSection === "cross" && (
            <>
              {toggle("Enable Cross Button", "crossEnabled")}
              {select("Cross Style", "crossStyle", [["circle","Circle"],["square","Square"],["minimal","Minimal"]])}
              {color("Cross Color", "crossColor")}
              {color("Fill Color", "crossFill")}
              {color("Stroke Color", "crossStroke")}
              {range("Cross Size", "crossSize", 18, 55, "px")}
              <Field label="Upload Custom Cross Icon">
                <input className="form-control custom-input" type="file" accept="image/png,image/jpeg,image/gif,image/webp" onChange={(e) => uploadCrossIcon(e.target.files?.[0])} />
                {styles.crossIcon && <button type="button" className="preview-select mt-2" onClick={() => updateStyle("crossIcon", null)}>Remove custom icon</button>}
              </Field>
              {range("Margin Top", "crossMarginTop", 0, 40, "px")}
              {range("Margin Bottom", "crossMarginBottom", 0, 40, "px")}
              {range("Margin Left", "crossMarginLeft", 0, 40, "px")}
              {range("Margin Right", "crossMarginRight", 0, 40, "px")}
            </>
          )}

          {activeStyleSection === "thankyou" && (
            <>
              <h4 className="settings-subheading">Thank You Title</h4>
              {color("Title Color", "thankTitleColor")}
              {select("Title Font", "thankTitleFont", [["Inter","Inter"],["Arial","Arial"],["Georgia","Georgia"],["Verdana","Verdana"],["Roboto","Roboto"]])}
              {range("Title Font Size", "thankTitleSize", 12, 40, "px")}
              {select("Title Style", "thankTitleStyle", [["normal","Normal"],["italic","Italic"],["underline","Underline"]])}
              {select("Title Alignment", "thankTitleAlign", [["left","Left"],["center","Center"],["right","Right"]])}
              {range("Title Margin Top", "thankTitleMarginTop", 0, 50, "px")}
              {range("Title Margin Bottom", "thankTitleMarginBottom", 0, 50, "px")}
              {range("Title Margin Left", "thankTitleMarginLeft", 0, 40, "px")}
              {range("Title Margin Right", "thankTitleMarginRight", 0, 40, "px")}

              <h4 className="settings-subheading">Thank You Subtitle</h4>
              {color("Subtitle Color", "thankSubtitleColor")}
              {select("Subtitle Font", "thankSubtitleFont", [["Inter","Inter"],["Arial","Arial"],["Georgia","Georgia"],["Verdana","Verdana"]])}
              {range("Subtitle Font Size", "thankSubtitleSize", 8, 25, "px")}
              {select("Subtitle Style", "thankSubtitleStyle", [["normal","Normal"],["italic","Italic"],["underline","Underline"]])}
              {select("Subtitle Alignment", "thankSubtitleAlign", [["left","Left"],["center","Center"],["right","Right"]])}
              {range("Subtitle Margin Top", "thankSubtitleMarginTop", 0, 50, "px")}
              {range("Subtitle Margin Bottom", "thankSubtitleMarginBottom", 0, 50, "px")}
              {range("Subtitle Margin Left", "thankSubtitleMarginLeft", 0, 40, "px")}
              {range("Subtitle Margin Right", "thankSubtitleMarginRight", 0, 40, "px")}

              <h4 className="settings-subheading">Image Styling</h4>
              {range("Image Width", "thankImageWidth", 20, 100, "%")}
              {range("Image Height", "thankImageHeight", 50, 350, "px")}
              {range("Image Margin Top", "thankImageMarginTop", 0, 50, "px")}
              {range("Image Margin Bottom", "thankImageMarginBottom", 0, 50, "px")}
              {range("Image Margin Left", "thankImageMarginLeft", 0, 40, "px")}
              {range("Image Margin Right", "thankImageMarginRight", 0, 40, "px")}

              <h4 className="settings-subheading">Thank You Button</h4>
              {toggle("Occupy Full Width", "thankButtonFullWidth")}
              {color("Button Border", "thankButtonBorder")}
              {color("Button Text", "thankButtonText")}
              {color("Button Background", "thankButtonBackground")}
              {select("Button Font", "thankButtonFont", [["Inter","Inter"],["Arial","Arial"],["Georgia","Georgia"],["Verdana","Verdana"]])}
              {range("Button Font Size", "thankButtonFontSize", 8, 24, "px")}
              {select("Button Font Style", "thankButtonFontStyle", [["normal","Normal"],["italic","Italic"],["underline","Underline"]])}
              {range("Button Height", "thankButtonHeight", 30, 80, "px")}
              {!styles.thankButtonFullWidth && range("Button Width", "thankButtonWidth", 20, 100, "%")}
              {range("Button Border Width", "thankButtonBorderWidth", 0, 5, "px")}
              {range("Button Radius TL", "thankButtonRadiusTL", 0, 30, "px")}
              {range("Button Radius TR", "thankButtonRadiusTR", 0, 30, "px")}
              {range("Button Radius BL", "thankButtonRadiusBL", 0, 30, "px")}
              {range("Button Radius BR", "thankButtonRadiusBR", 0, 30, "px")}
              {select("Button Alignment", "thankButtonAlign", [["left","Left"],["center","Center"],["right","Right"]])}
              {range("Button Margin Top", "thankButtonMarginTop", 0, 50, "px")}
              {range("Button Margin Bottom", "thankButtonMarginBottom", 0, 50, "px")}
              {range("Button Margin Left", "thankButtonMarginLeft", 0, 40, "px")}
              {range("Button Margin Right", "thankButtonMarginRight", 0, 40, "px")}
            </>
          )}
        </div>
      </div>
    );
  };

  const renderPreview = () => (
    <section className="preview-panel">
      <div className="preview-heading">
        <div>
          <h2>Live Preview</h2>
          <p>{showThankYou ? "Thank You Page" : `Question ${previewIndex + 1} of ${questions.length}`}</p>
        </div>
        <span className="live-status"><span /> Live</span>
      </div>

      <div
        className="device-area"
        style={{
          background: `linear-gradient(rgba(16,24,40,${styles.backdropOpacity / 100}),rgba(16,24,40,${styles.backdropOpacity / 100})), ${styles.backdrop}`
        }}
      >
        <div className="mobile-device">
          <div className="mobile-notch" />

          <div className="mobile-screen" style={previewStyle}>
            {styles.crossEnabled && (
              <button
                className={`preview-cross ${styles.crossStyle}`}
                style={{
                  color: styles.crossColor,
                  background: styles.crossFill,
                  borderColor: styles.crossStroke,
                  width: styles.crossSize,
                  height: styles.crossSize,
                  marginTop: `${styles.crossMarginTop}px`,
                  marginBottom: `${styles.crossMarginBottom}px`,
                  marginLeft: `${styles.crossMarginLeft}px`,
                  marginRight: `${styles.crossMarginRight}px`
                }}
                onClick={resetPreview}
                aria-label="Close survey"
              >
                {styles.crossIcon ? <img src={styles.crossIcon} alt="" style={{ width: "65%", height: "65%", objectFit: "contain" }} /> : <LuX />}
              </button>
            )}

            {showThankYou ? (
              <div className="thankyou-content">
                {renderThankYouMedia()}
                <div className="thankyou-check"><LuCheck /></div>
                <h3 style={{
                  color: styles.thankTitleColor,
                  fontFamily: styles.thankTitleFont,
                  fontSize: `${styles.thankTitleSize}px`,
                  fontStyle: styles.thankTitleStyle === "italic" ? "italic" : "normal",
                  textDecoration: styles.thankTitleStyle === "underline" ? "underline" : "none",
                  textAlign: styles.thankTitleAlign,
                  marginTop: `${styles.thankTitleMarginTop}px`,
                  marginBottom: `${styles.thankTitleMarginBottom}px`,
                  marginLeft: `${styles.thankTitleMarginLeft}px`,
                  marginRight: `${styles.thankTitleMarginRight}px`
                }}>
                  {thankYou.title}
                </h3>
                <p style={{
                  color: styles.thankSubtitleColor,
                  fontFamily: styles.thankSubtitleFont,
                  fontSize: `${styles.thankSubtitleSize}px`,
                  fontStyle: styles.thankSubtitleStyle === "italic" ? "italic" : "normal",
                  textDecoration: styles.thankSubtitleStyle === "underline" ? "underline" : "none",
                  textAlign: styles.thankSubtitleAlign,
                  marginTop: `${styles.thankSubtitleMarginTop}px`,
                  marginBottom: `${styles.thankSubtitleMarginBottom}px`,
                  marginLeft: `${styles.thankSubtitleMarginLeft}px`,
                  marginRight: `${styles.thankSubtitleMarginRight}px`
                }}>
                  {thankYou.description}
                </p>
                {thankYou.buttonText && (
                  <button
                    className="survey-submit"
                    style={thankYouButtonStyle}
                    onClick={() => {
                      if (thankYou.redirectType === "url") {
                        try {
                          const url = new URL(thankYou.redirectUrl);
                          if (url.protocol === "http:" || url.protocol === "https:") {
                            window.open(url.href, "_blank", "noopener,noreferrer");
                          }
                        } catch {
                          alert("Please enter a valid HTTP or HTTPS URL.");
                        }
                      }
                    }}
                  >
                    {thankYou.buttonText}
                  </button>
                )}
                <div className="powered-by">Powered by AppVersal</div>
              </div>
            ) : currentQuestion && (
              !previewDelayPassed ? (
                <div className="survey-content" style={{ textAlign: "center", paddingTop: "45%" }}>
                  <div className="spinner-border text-primary" role="status" aria-label="Loading survey" />
                  <p className="mt-3">Your survey will appear shortly...</p>
                </div>
              ) : <>
                <div className="survey-top">
                  <span>{campaignName.toUpperCase()}</span>
                  <span>{previewIndex + 1} / {questions.length}</span>
                </div>

                <div className="progress-track">
                  <div style={{
                    width: `${((previewIndex + 1) / questions.length) * 100}%`
                  }} />
                </div>

                <div className="survey-content">
                  <div className="question-number">
                    QUESTION {String(previewIndex + 1).padStart(2, "0")}
                  </div>

                  <h3 style={titleStyle}>
                    {currentQuestion.title || "Your question title"}
                  </h3>

                  <p style={{
                    color: styles.subtitleColor,
                    fontFamily: styles.subtitleFont,
                    fontSize: styles.subtitleSize,
                    fontWeight: styles.subtitleWeight,
                    fontStyle: styles.subtitleStyle === "italic" ? "italic" : "normal",
                    textDecoration: styles.subtitleStyle === "underline" ? "underline" : "none",
                    textAlign: styles.subtitleAlign,
                    marginTop: `${styles.subtitleMarginTop}px`,
                    marginBottom: `${styles.subtitleMarginBottom}px`,
                    marginLeft: `${styles.subtitleMarginLeft}px`,
                    marginRight: `${styles.subtitleMarginRight}px`
                  }}>
                    {currentQuestion.description}
                  </p>

                  <div className="preview-options" style={styles.optionLayout === "alternative" ? {
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: `${styles.optionSpacing}px`
                  } : undefined}>
                    {currentQuestion.options.map((option, index) => {
                      const isCheckbox = currentQuestion.optionType === "checkbox" || styles.optionLayout === "checkbox";
                      const checked = isCheckbox
                        ? (Array.isArray(responses[previewIndex]) ? responses[previewIndex] : []).includes(option)
                        : responses[previewIndex] === option;

                      return (
                        <button
                          key={index}
                          className={`preview-option ${checked ? "selected" : ""} ${currentQuestion.optionType === "filled" || styles.optionLayout === "filled" ? "filled-option" : ""}`}
                          style={optionStyle(option, checked)}
                          onClick={() => {
                            if (isCheckbox) {
                              const previous = Array.isArray(responses[previewIndex]) ? responses[previewIndex] : [];
                              selectAnswer(
                                checked
                                  ? previous.filter((v) => v !== option)
                                  : [...previous, option]
                              );
                            } else {
                              selectAnswer(option);
                            }
                          }}
                        >
                          <span className={`radio-circle ${isCheckbox ? "checkbox-circle" : ""}`} style={{ marginRight: `${styles.bulletSpacing}px` }}>
                            {checked && <LuCheck />}
                          </span>
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {currentQuestion.allowComments && (
                    <textarea
                      className="preview-comment"
                      placeholder={currentQuestion.commentsPlaceholder}
                      value={comments[previewIndex] || ""}
                      onChange={(e) => setComments((prev) => ({
                        ...prev,
                        [previewIndex]: e.target.value
                      }))}
                      style={{
                        borderColor: styles.commentBorder,
                        color: styles.commentText,
                        background: styles.commentBackground,
                        borderWidth: styles.commentBorderWidth,
                        fontFamily: styles.commentFont,
                        fontSize: `${styles.commentFontSize}px`,
                        fontWeight: styles.commentFontWeight,
                        fontStyle: styles.commentFontStyle,
                        textAlign: styles.commentAlign,
                        marginTop: `${styles.commentMarginTop}px`,
                        marginBottom: `${styles.commentMarginBottom}px`,
                        marginLeft: `${styles.commentMarginLeft}px`,
                        marginRight: `${styles.commentMarginRight}px`
                      }}
                    />
                  )}

                  <div className="preview-navigation" style={{
                    justifyContent: styles.buttonAlign === "left" ? "flex-start" : styles.buttonAlign === "right" ? "flex-end" : "center"
                  }}>
                    {previewIndex > 0 && (
                      <button className="preview-back" onClick={() => setPreviewIndex(previewIndex - 1)}>
                        <LuArrowLeft />
                      </button>
                    )}
                    <button
                      className="survey-submit"
                      style={buttonStyle}
                      onClick={nextPreview}
                    >
                      {currentQuestion.buttonText || "Continue"}
                      <LuArrowRight />
                    </button>
                  </div>

                  <div className="powered-by">Powered by AppVersal</div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="preview-footer">
        <LuSmartphone />
        <span>Mobile preview</span>
        <span className="preview-resolution">375 × 812</span>
      </div>

      <div className="preview-controls">
        <button onClick={resetPreview}>Reset Preview</button>
        <button onClick={() => setShowThankYou(!showThankYou)} disabled={!thankYou.enabled}>
          {showThankYou ? "Question Preview" : "Thank You Preview"}
        </button>
      </div>
    </section>
  );

  const analyticsStats = [
    { label: "Survey Questions", value: questions.length, detail: "Configured in this campaign" },
    { label: "Answer Options", value: questions.reduce((sum, q) => sum + (q.options?.length || 0), 0), detail: "Across all questions" },
    { label: "Comments Enabled", value: questions.filter((q) => q.allowComments).length, detail: "Questions accept comments" },
    { label: "Conditional Rules", value: questions.filter((q) => q.condition?.enabled).length, detail: "Configured redirects" }
  ];

  const renderAnalyticsPage = () => (
    <div className="page-content">
      <section className="page-heading">
        <div>
          <div className="eyebrow">WORKSPACE OVERVIEW</div>
          <h1>Analytics</h1>
          <p>Review the structure and configuration of your survey campaign.</p>
        </div>
        <button className="preview-button" onClick={() => setActivePage("builder")}><LuFileText /> Back to Builder</button>
      </section>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 16, marginBottom: 22 }}>
        {analyticsStats.map((item) => (
          <div className="editor-card" key={item.label} style={{ marginBottom: 0 }}>
            <p style={{ color: "#667085", marginBottom: 8 }}>{item.label}</p>
            <h2 style={{ color: "#635bff", fontSize: 30, margin: "0 0 6px" }}>{item.value}</h2>
            <small style={{ color: "#929bad" }}>{item.detail}</small>
          </div>
        ))}
      </div>
      <div className="editor-card">
        <h2 style={{ fontSize: 17, marginBottom: 8 }}>Response Analytics</h2>
        <p style={{ color: "#667085", marginBottom: 0 }}>No respondent submissions have been collected yet. This assignment currently stores survey configuration and preview interactions in the browser; it does not include a backend response collection system. Response charts will become available when real submissions are connected.</p>
      </div>
      <div className="editor-card">
        <h2 style={{ fontSize: 17, marginBottom: 16 }}>Question Overview</h2>
        <div style={{ overflowX: "auto" }}>
          <table className="table align-middle">
            <thead><tr><th>#</th><th>Question</th><th>Options</th><th>Comments</th><th>Conditional Logic</th></tr></thead>
            <tbody>
              {questions.map((q, i) => (
                <tr key={q.id}><td>{i + 1}</td><td>{q.title || "Untitled question"}</td><td>{q.options?.length || 0}</td><td>{q.allowComments ? "Enabled" : "Disabled"}</td><td>{q.condition?.enabled ? "Enabled" : "Disabled"}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderSettingsPage = () => (
    <div className="page-content">
      <section className="page-heading">
        <div>
          <div className="eyebrow">WORKSPACE PREFERENCES</div>
          <h1>Settings</h1>
          <p>Manage your campaign and local draft preferences.</p>
        </div>
        <span className="autosave-status"><LuCheck /> {saveStatus}</span>
      </section>
      <div className="editor-card" style={{ maxWidth: 760 }}>
        <h2 style={{ fontSize: 17, marginBottom: 18 }}>Campaign Settings</h2>
        <Field label="Campaign Name">
          <TextControl value={campaignName} onChange={setCampaignName} placeholder="Enter campaign name" />
        </Field>
        <div className="comments-toggle" style={{ marginTop: 18 }}>
          <div><strong>Automatic Draft Saving</strong><small>Changes are saved automatically in this browser.</small></div>
          <span className="draft-badge"><span /> Enabled</span>
        </div>
        <p style={{ color: "#929bad", fontSize: 12, marginTop: 14 }}>Your survey draft is stored in this browser's local storage. It is not synced to an online account or another device.</p>
      </div>
      <div className="editor-card" style={{ maxWidth: 760 }}>
        <h2 style={{ fontSize: 17, marginBottom: 8 }}>Reset Campaign</h2>
        <p style={{ color: "#667085" }}>Restore the campaign to its default question, Thank You page, and styling settings. This will replace the current saved draft.</p>
        <button className="delete-option" style={{ width: "auto", padding: "9px 16px", fontSize: 12 }} onClick={() => {
          if (!window.confirm("Reset the complete survey campaign? This will replace your saved draft.")) return;
          setCampaignName("Customer Feedback Survey");
          setQuestions([makeQuestion(0)]);
          setThankYou({ ...defaultThankYou });
          setStyles({ ...defaultStyle });
          setResponses({});
          setComments({});
          setPreviewIndex(0);
          setShowThankYou(false);
          setActivePage("builder");
          setActiveTab("content");
        }}>Reset Campaign</button>
      </div>
    </div>
  );

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><LuLayers /></div>
          <span>AppVersal</span>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          <button type="button" className={`nav-item ${activePage === "builder" ? "active" : ""}`} style={{ width: "100%", border: 0, background: "transparent", textAlign: "left", cursor: "pointer" }} onClick={() => setActivePage("builder")}><LuFileText /> Survey Builder</button>
          <button type="button" className={`nav-item ${activePage === "analytics" ? "active" : ""}`} style={{ width: "100%", border: 0, background: "transparent", textAlign: "left", cursor: "pointer" }} onClick={() => setActivePage("analytics")}><LuChartBar /> Analytics</button>
        </nav>

        <div className="sidebar-bottom">
          <button type="button" className={`nav-item ${activePage === "settings" ? "active" : ""}`} style={{ width: "100%", border: 0, background: "transparent", textAlign: "left", cursor: "pointer" }} onClick={() => setActivePage("settings")}><LuSettings /> Settings</button>
          <div className="profile-card">
            <div className="avatar">AK</div>
            <div className="profile-info">
              <strong>Workspace Admin</strong>
              <small>Survey Workspace</small>
            </div>
            <LuChevronDown />
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> <strong>{activePage === "builder" ? "Survey Builder" : activePage === "analytics" ? "Analytics" : "Settings"}</strong></div>
          <div className="topbar-actions">
            <button className="icon-btn" aria-label="Notifications"><LuBell /></button>
            <div className="top-avatar">AK</div>
          </div>
        </header>

        {activePage === "analytics" ? renderAnalyticsPage() : activePage === "settings" ? renderSettingsPage() : <div className="page-content">
          <section className="page-heading">
            <div>
              <div className="eyebrow">CAMPAIGN BUILDER</div>
              <h1>{campaignName}</h1>
              <p>Create, customize and preview your survey campaign.</p>
            </div>
            <div className="heading-actions">
              <span className="draft-badge"><span /> Draft</span>
              <span className={`autosave-status ${saveStatus === "Save failed" ? "save-error" : ""}`}>
                <LuCheck /> {saveStatus}
              </span>
              <button className="preview-button" onClick={() => setShowPreview(!showPreview)}>
                <LuEye /> {showPreview ? "Hide Preview" : "Show Preview"}
              </button>
            </div>
          </section>

          <div className="builder-tabs">
            <button className={activeTab === "content" ? "tab active-tab" : "tab"} onClick={() => setActiveTab("content")}>
              <LuFileText /> Content
            </button>
            <button className={activeTab === "styling" ? "tab active-tab" : "tab"} onClick={() => setActiveTab("styling")}>
              <LuPalette /> Styling
            </button>
          </div>

          <div className={`builder-layout ${!showPreview ? "no-preview" : ""}`}>
            <section className="editor-panel">
              {activeTab === "content" ? renderContentEditor() : renderStyleEditor()}
            </section>
            {showPreview && renderPreview()}
          </div>
        </div>}
      </main>
    </div>
  );
}

export default App;
