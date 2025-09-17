import React from "react";
import Projectcard from "./Projectcard";
import bannerImg from "./../assets/vitamin defeciency.jpg";
import medico from "./../assets/medical recommendation.jpg";
import food from './../assets/food recipie app.jpg'

const Projects = () => {
  return (
    <div id='Projects'className="flex flex-wrap gap-6 justify-center py-10 bg-[#1a1c2c]">
      <Projectcard
        title="Vitamin Deficiency Detection"
        main="Detects vitamin deficiencies using image classification."
        details="This project uses a Convolutional Neural Network trained on tongue images to predict possible vitamin deficiencies. It integrates image preprocessing, model training, and real-time prediction."
        imgSrc={bannerImg}
      />
      <Projectcard
        title="Medical Recommendation System"
        main="AI-powered system to suggest medical treatments."
        details="This application collects user symptoms and matches them to potential diagnoses using a machine learning model, providing medication and treatment suggestions."
        imgSrc={medico}
      />
      <Projectcard
  title="Food Recipe App"
  main="Find and explore thousands of recipes with ease."
  details="This React-based application allows users to search for recipes using keywords, view step-by-step cooking instructions, and filter recipes by category or ingredients. It fetches real-time data from a public recipe API and includes features like a favorites list, nutrition facts, and responsive UI."
  imgSrc={food} 
/>
    </div>
  );
};

export default Projects;
