import React, { Component } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import ExperienceAccordion from "../../containers/experienceAccordion/ExperienceAccordion.js";
import "./Experience.css";
import { experience } from "../../portfolio.js";
import { Fade } from "react-reveal";
import ExperienceImg from "./ExperienceImg";
import { LanguageContext } from "../../contexts/LanguageContext";

class Experience extends Component {
  static contextType = LanguageContext;

  render() {
    const theme = this.props.theme;
    const language = this.context.language;

    const getText = (item, key) => item[`${key}_${language}`] || item[key];

    return (
      <div className="experience-main">
        <Header theme={theme} />

        <div className="basic-experience">
          <Fade bottom duration={2000} distance="40px">
            <div className="experience-heading-div">
              <div className="experience-heading-img-div">
                <ExperienceImg theme={theme} />
              </div>

              <div className="experience-heading-text-div">
                <h1
                  className="experience-heading-text"
                  style={{ color: theme.text }}
                >
                  {getText(experience, "title")}
                </h1>

                <h3
                  className="experience-heading-sub-text"
                  style={{ color: theme.text }}
                >
                  {getText(experience, "subtitle")}
                </h3>

                <p
                  className="experience-header-detail-text subTitle"
                  style={{ color: theme.secondaryText }}
                >
                  {getText(experience, "description")}
                </p>
              </div>
            </div>
          </Fade>
        </div>

        <ExperienceAccordion
          sections={experience.sections}
          theme={theme}
          language={language}
        />

        <Footer theme={theme} onToggle={this.props.onToggle} />
        <TopButton theme={theme} />
      </div>
    );
  }
}

export default Experience;
