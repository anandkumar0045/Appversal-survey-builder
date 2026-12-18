
import React from "react";

function MobilePreview({
  question,
  questionIndex,
  totalQuestions,
  bgColor,
  buttonColor
}) {
  const [selected, setSelected] = React.useState("");

  React.useEffect(() => {
    setSelected("");
  }, [questionIndex]);

  if (!question) return null;


if (showThankYou && thankYou?.enabled) {
  return (
    <section className="preview-panel">
      <div className="preview-heading">
        <div>
          <h2>Live Preview</h2>
          <p>Thank You Page</p>
        </div>
        <span className="live-status">
          <span /> Live
        </span>
      </div>

      <div className="device-area">
        <div className="mobile-device">
          <div className="mobile-notch" />

          <div className="mobile-screen thankyou-preview">
            {thankYou.image && (
              <img
                src={thankYou.image}
                alt="Thank you"
                className="thankyou-image"
              />
            )}

            <div className="thankyou-check">✓</div>

            <h3>{thankYou.title}</h3>
            <p>{thankYou.description}</p>

            <button
              className="survey-submit"
              style={{ background: buttonColor }}
              onClick={() => {
                if (
                  thankYou.redirectType === "url" &&
                  /^https?:\/\//i.test(thankYou.redirectUrl)
                ) {
                  window.open(
                    thankYou.redirectUrl,
                    "_blank",
                    "noopener,noreferrer"
                  );
                }
              }}
            >
              {thankYou.buttonText}
            </button>

            <div className="powered-by">Powered by AppVersal</div>
          </div>
        </div>
      </div>
    </section>
  );
}


  return (
    <section className="preview-panel">
      <div className="preview-heading">
        <div>
          <h2>Live Preview</h2>
          <p>See your changes in real time.</p>
        </div>

        <span className="live-status">
          <span></span> Live
        </span>
      </div>

      <div className="device-area">
        <div className="mobile-device">
          <div className="mobile-notch"></div>

          <div
            className="mobile-screen"
            style={{ background: bgColor }}
          >
            <div className="survey-top">
              <span>YOUR BRAND</span>

              <span>
                {questionIndex + 1} / {totalQuestions}
              </span>
            </div>

            <div className="progress-track">
              <div
                style={{
                  width: `${((questionIndex + 1) / totalQuestions) * 100}%`
                }}
              />
            </div>

            <div className="survey-content">
              <div className="question-number">
                QUESTION {String(questionIndex + 1).padStart(2, "0")}
              </div>

              <h3>{question.title || "Your question title"}</h3>

              <p>{question.description}</p>

              <div className="preview-options">
                {question.options.map((option, index) => (
                  <button
                    type="button"
                    key={index}
                    className={
                      selected === option
                        ? "preview-option selected"
                        : "preview-option"
                    }
                    onClick={() => setSelected(option)}
                  >
                    <span className="radio-circle">
                      {selected === option && <span />}
                    </span>

                    {option}
                  </button>
                ))}
              </div>

              {question.allowComments && (
                <textarea
                  className="preview-comment"
                  placeholder={
                    question.commentsPlaceholder ||
                    "Write your comments..."
                  }
                  rows="3"
                />
              )}

              <button
                type="button"
                className="survey-submit"
                style={{ background: buttonColor }}
              >
                {question.buttonText || "Continue"}
                <span>→</span>
              </button>

              <div className="powered-by">
                Powered by AppVersal
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="preview-footer">
        <span>▯</span>
        <span>Mobile preview</span>
        <span className="preview-resolution">375 × 812</span>
      </div>
    </section>
  );
}

export default MobilePreview;
