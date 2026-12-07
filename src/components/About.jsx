import React from 'react'

export default function About() {
  return (
    <div className="bg-black text-white py-20" id="about">
      <div className='container mx-auto px-8 md:px-16 lg:px-24 '>
        <div className="text-4xl font-bold text-center mb-12">
          <span className="border-b-4 border-white">About Me</span>
        </div>
        <div className='flex flex-col md:flex-row items-center md:space-x-12'>
          <div className='flex-1'>
            <p className='text-lg'>
              I'm a Full-Stack Software Engineer with professional experience in building scalable, modern,
              and user-focused web applications. I specialize in developing end-to-end solutions using React,
              Next.js, TypeScript, Node.js, GraphQL, and PostgreSQL,
              with a strong focus on clean architecture, responsive interfaces, and maintainable code.
              Throughout my professional experience, I've contributed to developing AI-powered platforms,
              agent management systems, real-time communication features, and business automation solutions.
              I'm passionate about solving complex problems, exploring emerging technologies, and
              transforming ideas into reliable software products.
              I continuously strive to grow as an engineer, embrace new challenges, and build
              impactful digital solutions that create real value.
            </p>
          </div>
        </div>

        <h2 className='text-4xl font-bold text-center mt-[40px]'>Education</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mt-[30px] ">
          <div className="bg-gray-800 p-6 rounded-lg hover:shadow-lg 
          transform transition-transform duration-300 hover:scale-105">
            <h3 className="text-2xl font-bold mb-7">
              University of Moratuwa<br />
              BSc (Hons) in Information Technology
            </h3>
            <p className="text-gray-300 mb-4">
              Graduated with a Bachelor of Science (Honours) in Information Technology from the University of 
              Moratuwa. Developed a strong foundation in software engineering, full-stack development, 
              database management, and problem-solving through academic coursework and practical projects.
            </p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg hover:shadow-lg 
          transform transition-transform duration-300 hover:scale-105">
            <h3 className="text-2xl font-bold mb-7">
              Ruhunu Vijayaba College
            </h3>
            <p className="text-gray-300 mb-4">
              In 2020, I completed the GCE Advanced Level in the Physical Science stream</p>
          </div>
        </div>

      </div>
    </div>
  )
}
