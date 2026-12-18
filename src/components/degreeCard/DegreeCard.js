import React, { Component } from "react";
import "./DegreeCard.css";
import { Fade, Flip } from "react-reveal";
import { LanguageContext } from "../../contexts/LanguageContext";

class DegreeCard extends Component {
  static contextType = LanguageContext;

  render() {
    const degree = this.props.degree;
    const theme = this.props.theme;
    const { language, t } = this.context;

    // Récupérer le texte dans la langue sélectionnée
    // Si la traduction manque, conserver le texte original.
    const localized = (field) => {
      return degree[`${field}_${language}`] || degree[field];
    };

    const descriptions =
      degree[`descriptions_${language}`] || degree.descriptions;

    return (
      <div className="degree-card">
        {degree.logo_path && (
          <Flip left duration={2000}>
            <div className="card-img">
              <img
                style={{
                  maxWidth: "100%",
                  maxHeight: "100%",
                  transform: "scale(0.9)",
                }}
                src={require(`../../assests/images/${degree.logo_path}`)}
                alt={degree.alt_name}
              />
            </div>
          </Flip>
        )}

        <Fade right duration={2000} distance="40px">
          <div
            className="card-body"
            style={{ width: degree.logo_path ? "90%" : "100%" }}
          >
            <div
              className="body-header"
              style={{ backgroundColor: theme.headerColor }}
            >
              <div className="body-header-title">
                <h2 className="card-title" style={{ color: theme.text }}>
                  {localized("title")}
                </h2>

                <h3 className="card-subtitle" style={{ color: theme.text }}>
                  {localized("subtitle")}
                </h3>
              </div>

              <div className="body-header-duration">
                <h3 className="duration" style={{ color: theme.text }}>
                  {localized("duration")}
                </h3>
              </div>
            </div>

            <div className="body-content">
              {descriptions.map((sentence, index) => (
                <p
                  key={index}
                  className="content-list"
                  style={{ color: theme.text }}
                >
                  {sentence}
                </p>
              ))}

              {degree.website_link && (
                <a
                  href={degree.website_link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div
                    className="visit-btn"
                    style={{ backgroundColor: theme.headerColor }}
                  >
                    <p className="btn" style={{ color: theme.text }}>
                      {t("visit_website")}
                    </p>
                  </div>
                </a>
              )}
            </div>
          </div>
        </Fade>
      </div>
    );
  }
}

export default DegreeCard;
