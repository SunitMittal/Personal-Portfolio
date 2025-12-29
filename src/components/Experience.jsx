import React from "react";
import webverseLogo from "../assets/c.png";
import agcLogo from "../assets/cpp.png";

const experiences = [
  {
    id: 0,
    img: webverseLogo,
    role: "Project Engineer",
    company: "Wipro Ltd",
    date: "Mar 2025 – Present",
    desc: [
      "Contributed in a project as a React Developer, implementing UI components, integrating APIs, and fixing bugs.",
      "Part of a project as a DBA, working with Oracle DB to investigate and resolve production issues and support database operations",
    ],
    skills: [
      "Java",
      "JavaScript",
      "React JS",
      "Tailwind CSS",
      "MySQL",
      "Oracle",
    ],
  },
  {
    id: 1,
    img: agcLogo,
    role: "Web Developer Intern",
    company: "Goyal IT Consultancy Private Ltd",
    date: "Aug 2024– Oct 2024",
    desc: [
      "Developed backend modules using Node.js, Express.js, and MongoDB for CRUD operations and REST APIs.",
      "Implemented server-side validation, optimized backend performance, enhanced API response handling, and ensured seamless frontend-backend communication.",
    ],
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "MongoDb",
      "Express Js",
      "React JS",
      "Node JS",
      "Tailwind CSS",
      "MySQL",
    ],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 pb-24 sm:px-[15vw] lg:px-[13vw] font-sans bg-skills-gradient clip-path-custom-2"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EXPERIENCE</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A collection of my work experience and the roles I have taken in various organizations
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 sm:translate-x-0 w-1 bg-white h-full"></div>

        {/* Experience Entries */}
        {experiences.map((experience, index) => (
          <div
            key={experience.id}
            className={`flex flex-col sm:flex-row items-center mb-12 ${
              index % 2 === 0 ? "sm:justify-end" : "sm:justify-start"
            }`}
          >
            {/* Timeline Circle */}
            <div className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 bg-gray-400 border-4 border-[#8245ec] lg:w-16 lg:h-16 sm:w-13 sm:h-13 rounded-full flex justify-center items-center z-10">
              <img
                src={experience.img}
                alt={experience.company}
                className="w-full h-full object-cover rounded-full"
              />
            </div>

            {/* Content Section */}
            <div
              className={`w-full sm:max-w-md lg:px-8 sm:p-4 rounded-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] ${
                index % 2 === 0 ? "sm:ml-0" : "sm:mr-0"
              } sm:ml-25 sm:mr-24 lg:ml-25 lg:mr-24 transform transition-transform duration-300 hover:scale-104`}
            >
              {/* Flex container for image and text */}
              <div className="flex items-center space-x-6">
                {/* Company Logo/Image */}
                <div className="w-16 h-16 bg-white rounded-md overflow-hidden">
                  <img
                    src={experience.img}
                    alt={experience.company}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Role, Company Name, and Date */}
                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-white">
                      {experience.role}
                    </h3>
                    <h4 className="text-md sm:text-sm text-gray-300">
                      {experience.company}
                    </h4>
                  </div>
                  {/* Date at the bottom */}
                  <p className="text-sm text-gray-500 mt-2">
                    {experience.date}
                  </p>
                </div>
              </div>

              <ul className="mt-4 text-gray-400">
                <li>{experience.desc[0]}</li>
                <li>{experience.desc[1]}</li>
              </ul>
              
              <div className="mt-4">
                <h5 className="font-medium text-white">Skills:</h5>
                <ul className="flex flex-wrap mt-2">
                  {experience.skills.map((skill, index) => (
                    <li
                      key={index}
                      className="bg-[#8245ec] text-gray-300 px-4 py-1 text-xs sm:text-sm rounded-lg mr-2 mb-2 border border-gray-400"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
