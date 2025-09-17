import React from "react";
import { MdOutlineEmail } from "react-icons/md";
import { CiLinkedin } from "react-icons/ci";
import { FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <div
      id="Contact"
      className="flex justify-around bg-[#465697] text-white p-10 md:p-12 items-center flex-wrap"
    >
      <div className="mb-6 md:mb-0">
        <h1 className="text-2xl md:text-6xl font-bold">Contact</h1>
        <h3 className="text-sm md:text-2xl font-normal">
          Feel Free to Reach Out
        </h3>
      </div>

      <ul className="text-sm md:text-xl space-y-3">
        <li className="flex gap-2 items-center">
          <MdOutlineEmail size={20} />
          <a
            href="mailto:rachanayashwant22@gmail.com"
            className="hover:underline"
          >
            rachanayashwant22@gmail.com
          </a>
        </li>
        <li className="flex gap-2 items-center">
          <CiLinkedin size={20} />
          <a
            href="https://www.linkedin.com/in/rachana-yashwant"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            linkedin.com/in/rachana-yashwant
          </a>
        </li>
        <li className="flex gap-2 items-center">
          <FaGithub size={20} />
          <a
            href="https://github.com/28RachanaYashwant"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            github.com/28RachanaYashwant
          </a>
        </li>
      </ul>
    </div>
  );
};

export default Footer;
