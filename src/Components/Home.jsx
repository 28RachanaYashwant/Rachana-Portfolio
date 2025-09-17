import React from "react";
import avatarImg from "../assets/avatar.png";
import Textchange from "../Textchange";
const Home = () => {
  return (
    <div className="text-white flex w-full justify-between items-start p-10 md:p-20 ">
      <div className="md:w-2/4 md:pt-10">
        <h1 className="text-3xl md:text-6xl font-bold flex leading-normal tracking-tighter  mb-4 md:mb-6">
         <Textchange/>
        </h1>
        <p className="text-sm md:text-2xl tracking-tight">
           I love creating beautiful and easy-to-use
          websites. With a mix of coding skills and creativity, I enjoy turning
          ideas into simple, functional, and fun digital experiences🌸. 
        </p>
        <button className="mt-5 md:md-10 text-white p-02 px-3 text-sm md:text-lg md:py-2 md:px-4 hover:opacity-85
        duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]">Contact Me</button>
      </div>
      <img  className="w-2/5"src={avatarImg}></img>
    </div>
  );
};

export default Home;
