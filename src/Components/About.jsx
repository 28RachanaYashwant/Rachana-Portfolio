import React from "react";
import aboutimg from "../assets/about.png"; // make sure the extension is correct
import { IoArrowForward } from "react-icons/io5";

const About = () => {
  return (
    <div id="About"
      className="text-white md:flex overflow-hidden items-center md:flex-wrap md:justify-center 
      bg-black shadow-xl md:mx-20 bg-opacity-30 rounded-lg p-12"
    >
      <div className="md:flex flex-wrap flex-col md:flex-row items-center">
        <img className="md:h-80 rounded-lg" src={aboutimg} alt="About" />

        <ul className="ml-6">
          <li className="flex gap-3 py-4">
            <IoArrowForward size={30} className="mt-1" />
            <div className="w-96">
              <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                Frontend Developer
              </h1>
              <p className="text-sm md:text-md leading-tight">
                I'm a passionate Frontend Developer with a focus on building
                responsive, user-friendly web interfaces using modern
                technologies like React, JavaScript, and Tailwind CSS. I enjoy
                turning complex problems into simple, elegant solutions and
                strive to create seamless user experiences with clean,
                maintainable code.
              </p>
            </div>
          </li>

          <li className="flex gap-3 py-4">
            <IoArrowForward size={30} className="mt-1" />
            <div className="w-96">
              <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                UI/UX Developer
              </h1>
              <p className="text-sm md:text-md leading-tight">
                I love blending design and code to create intuitive, visually
                appealing, and accessible interfaces. With a focus on usability,
                wireframing, and modern design principles, I ensure that every
                user interaction feels smooth and engaging.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default About;
