import React, { Component } from "react";
import "./Educations.css";
import DegreeCard from "../../components/degreeCard/DegreeCard.js";
import { degrees } from "../../portfolio";
import { Fade } from "react-reveal";
import { LanguageContext } from "../../contexts/LanguageContext";

class Educations extends Component {
  static contextType = LanguageContext;

  render() {
    const theme = this.props.theme;
    const { t } = this.context;

    return (
      <div className="main" id="educations">
        <div className="educations-header-div">
          <Fade bottom duration={2000} distance="20px">
            <h1 className="educations-header" style={{ color: theme.text }}>
              {t("degrees_title")}
            </h1>
          </Fade>
        </div>

        <div className="educations-body-div">
          {degrees.degrees.map((degree, index) => {
            return <DegreeCard key={index} degree={degree} theme={theme} />;
          })}
        </div>
      </div>
    );
  }
}

export default Educations;
