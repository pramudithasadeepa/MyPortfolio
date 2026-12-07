import MYImage from "../assets/myphoto1.png.png";
import {
  FaDownload,
  FaEnvelope,
  FaFacebook,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

const CV_URL =
  "https://drive.google.com/file/d/1WKS4zFAAJ50XIVktMTsgkJwNoMMxt2-y/view?usp=sharing";

export default function About() {
  const handleScrollToProjects = () => {
    const projectsSection = document.getElementById("project");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-black text-white py-20" id="about">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <div className="text-4xl font-bold text-center mb-12">
          <span className="border-b-4 border-white">About Me</span>
        </div>

        <div className="bg-gray-800/40 border border-gray-700/80 rounded-2xl p-6 sm:p-10 lg:p-12 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-[320px] sm:max-w-[350px]">
                <div className="bg-gradient-to-b from-gray-700/70 via-gray-800 to-gray-900 border border-gray-700 rounded-xl overflow-hidden shadow-lg">
                  <img
                    src={MYImage}
                    alt="Pramuditha Sadeepa"
                    className="w-full h-[330px] sm:h-[370px] object-cover object-top"
                  />
                </div>

                
              </div>
            </div>

            <div className="lg:col-span-7 text-left">

              <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-4">
                I&apos;m a Full-Stack Software Engineer with professional
                experience in building scalable, modern, and user-focused web
                applications. I specialize in developing end-to-end solutions
                using React, Next.js, TypeScript, Node.js, GraphQL, and
                PostgreSQL, with a strong focus on clean architecture,
                responsive interfaces, and maintainable code.
              </p>

              <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-8">
                Throughout my professional experience, I&apos;ve contributed to
                developing AI-powered platforms, agent management systems,
                real-time communication features, and business automation
                solutions. I&apos;m passionate about solving complex problems,
                exploring emerging technologies, and transforming ideas into
                reliable software products. I continuously strive to grow as an
                engineer, embrace new challenges, and build impactful digital
                solutions that create real value.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleScrollToProjects}
                  className="bg-gradient-to-r from-green-400 to-blue-500 text-white font-medium px-6 py-2.5 rounded-full transform transition-transform duration-300 hover:scale-105"
                >
                  My Projects
                </button>
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-4xl font-bold text-center mt-16">Education</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div className="bg-gray-800 border border-gray-700/70 p-6 rounded-lg hover:shadow-lg transform transition-transform duration-300 hover:scale-105">
            <h3 className="text-2xl font-bold mb-5">
              University of Moratuwa
              <br />
              BSc (Hons) in Information Technology
            </h3>
            <p className="text-gray-300 leading-relaxed mb-2">
              Graduated with a Bachelor of Science (Honours) in Information
              Technology from the University of Moratuwa. Developed a strong
              foundation in software engineering, full-stack development,
              database management, and problem-solving through academic
              coursework and practical projects.
            </p>
          </div>
          <div className="bg-gray-800 border border-gray-700/70 p-6 rounded-lg hover:shadow-lg transform transition-transform duration-300 hover:scale-105">
            <h3 className="text-2xl font-bold mb-5">Ruhunu Vijayaba College</h3>
            <p className="text-gray-300 leading-relaxed mb-2">
              In 2020, I completed the GCE Advanced Level in the Physical
              Science stream
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
