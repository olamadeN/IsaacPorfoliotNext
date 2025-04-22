import React from "react";
import styles from "./exp.module.css";

const ExpTimeline = () => {
  const experiences = [
    { year: "2024", title: "Lead Product Designer", company: "ICT Unit, Abia State Government House.", description: "Worked on React apps." },
    { year: "2024", title: "Lead Creative Tutor", company: "ICT Unit, Abia State Government House.", description: "I was the main tutor for a 6-month Product Design Training Class held at the Abia State Government House. We successfully trained about 15 participants in product design." },
    { year: "2023", title: "Creative Designer, Product Manager", company: "Arise Contractors Group", description: "I redesigned the company’s website with key focus on driving conversion and customer retention and also worked closely with the developer to translate the User Interface designs into working code with an admin backend. Currently Live on the Web" },
    { year: "2022", title: "UI/UX, Visual Designer", company: "Tanda Secure Limited.", description: "Worked with the design team on the Tanda Secure Mobile App and Website (Currently live on Google and Apple App Stores). Also Designed visuals for promotion on social media." },
    { year: "2024", title: "Lead Product Designer", company: "ICT Unit, Abia State Government House.", description: "Worked on React apps." },
    { year: "2024", title: "Lead Creative Tutor", company: "ICT Unit, Abia State Government House.", description: "I was the main tutor for a 6-month Product Design Training Class held at the Abia State Government House. We successfully trained about 15 participants in product design." },
    { year: "2023", title: "Creative Designer, Product Manager", company: "Arise Contractors Group", description: "I redesigned the company’s website with key focus on driving conversion and customer retention and also worked closely with the developer to translate the User Interface designs into working code with an admin backend. Currently Live on the Web" },
    { year: "2022", title: "UI/UX, Visual Designer", company: "Tanda Secure Limited.", description: "Worked with the design team on the Tanda Secure Mobile App and Website (Currently live on Google and Apple App Stores). Also Designed visuals for promotion on social media." },
    { year: "2024", title: "Lead Product Designer", company: "ICT Unit, Abia State Government House.", description: "Worked on React apps." },
    { year: "2024", title: "Lead Creative Tutor", company: "ICT Unit, Abia State Government House.", description: "I was the main tutor for a 6-month Product Design Training Class held at the Abia State Government House. We successfully trained about 15 participants in product design." },
    { year: "2023", title: "Creative Designer, Product Manager", company: "Arise Contractors Group", description: "I redesigned the company’s website with key focus on driving conversion and customer retention and also worked closely with the developer to translate the User Interface designs into working code with an admin backend. Currently Live on the Web" },
    { year: "2022", title: "UI/UX, Visual Designer", company: "Tanda Secure Limited.", description: "Worked with the design team on the Tanda Secure Mobile App and Website (Currently live on Google and Apple App Stores). Also Designed visuals for promotion on social media." }
  ];

  return (
    <div className={styles.timelineContainer}>
      <div className={styles.timelineWrapper}>
        <div className={styles.timelineTrack}>
          {experiences.map((exp, index) => (
            <div key={index} className={styles.timelineItem}>
              <div className={styles.circle}></div>
              <div className={styles.content}>
                <h3>{exp.year}</h3>
                <h4>{exp.title}</h4>
                <h5>{exp.company}</h5>
                <p>{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExpTimeline;
