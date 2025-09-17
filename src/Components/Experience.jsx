import React from "react";
import { FaCss3, FaHtml5, FaJs, FaReact, FaBriefcase } from "react-icons/fa";
import { SiFigma, SiTypescript, SiRedis, SiMongodb } from "react-icons/si";
import bdiplusLogo from './../assets/bdi.webp';
import cranes from './../assets/cranes.jpeg';
import internpe from './../assets/internpe.jpg';

const Experience = () => {
  return (
    <div id="Experience" className="p-10 md:p-24">
      <h1 className="text-2xl md:text-4xl text-white font-bold mb-8">
        Experience
      </h1>

      <div className="flex flex-wrap items-start justify-around">
        {/* Skills Icons */}
        <div className="flex flex-wrap md:w-2/5 gap-8 md:p-12 py-10">
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <FaHtml5 color="#E34F26" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <SiFigma color="#F24E1E" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <FaJs color="#F7DF1E" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <FaCss3 color="#1572B6" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <FaReact color="#61DAFB" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <SiTypescript color="#3178C6" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <SiRedis color="#007396" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <SiMongodb color="#3776AB" size={50} />
          </span>
        </div>

        {/* Experience Cards (stacked vertically) */}
        <div className="flex flex-col gap-6 w-full md:w-2/5">
          <div className="flex gap-6 bg-slate-950 bg-opacity-45 rounded-lg p-6 items-center">
           <img src={bdiplusLogo} alt="Bdiplus Logo" className="w-12 h-12 object-contain" />
            <span className="text-white">
              <h2 className="leading-tight font-semibold">
                Full Stack Developer Intern
              </h2>
              <p className="text-sm leading-tight font-thin">
                Feb 2025 – Aug 2025
              </p>
              <ul className="text-sm p-2 list-disc list-inside">
                <p className="text-sm pt-2">
                  During my internship at Bdiplus, I worked on web applications
                  using React.js and Node.js, built responsive user interfaces,
                  integrated APIs, and collaborated with the team on both
                  frontend and backend development tasks.
                </p>
              </ul>
            </span>
          </div>

          <div className="flex gap-6 bg-slate-950 bg-opacity-45 rounded-lg p-6 items-center">
          <img src={cranes} alt="Bdiplus Logo" className="w-12 h-12 object-contain" />
            <span className="text-white">
              <h2 className="leading-tight font-semibold">
                Java Full Stack Developer
              </h2>
              <p className="text-sm leading-tight font-thin">
                Oct 2024 - Nov 2024
              </p>
              <p className="text-sm pt-2">
                As a Full Stack Intern at Cranes Varsity, I worked on both
                frontend and backend development. I developed an Employee
                Database Management System (DBMS) project where I handled tasks
                like creating user interfaces, connecting to databases, and
                managing CRUD operations.
              </p>
            </span>
          </div>
          <div className="flex gap-6 bg-slate-950 bg-opacity-45 rounded-lg p-6 items-center">
           <img src={internpe} alt="Bdiplus Logo" className="w-12 h-12 object-contain" />
            <span className="text-white">
              <h2 className="leading-tight font-semibold">UI/UX Intern</h2>
              <p className="text-sm leading-tight font-thin">
                Apr 2025 - May 2025
              </p>
              <p className="text-sm pt-2">
                Worked as a UI/UX Intern for 1 month, where I designed Figma
                layouts for a food app and contributed to various UI/UX tasks,
                including wireframing, prototyping, and improving user flow.
              </p>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
