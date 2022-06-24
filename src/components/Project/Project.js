import { Typography, Grid } from "@mui/material";
import React from "react";
import ProjectCard from "./ProjectCard";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";

import "./Project.css";

export default function Project() {
  const items = [
    <ProjectCard></ProjectCard>,
    <ProjectCard></ProjectCard>,
    <ProjectCard></ProjectCard>,
  ];
  return (
    <div align="center" className="project-section">
      <Typography
        variant="h4"
        color={"#fff"}
        align="center"
        sx={{ margin: "50px" }}>
        My Projects
      </Typography>

      <AliceCarousel
        mouseTracking
        autoPlay
        infinite
        autoPlayInterval={1000}
        disableButtonsControls
        items={items}
        disableSlideInfo={false}
        animationDuration={1500}
      />
    </div>
  );
}
