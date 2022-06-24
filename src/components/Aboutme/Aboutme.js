import { Typography, Grid } from "@mui/material";
import React from "react";
import "./aboutme.css";

function Aboutme() {
  return (
    <div className="about_section">
      <Typography
        variant="h4"
        color={"#fff"}
        align="center"
        sx={{ margin: "50px" }}>
        About Me
      </Typography>
      <Grid container sx={{ display: "flex", justifyContent: "center" }}>
        <Grid item xs={4} align="left" sx={{ color: "#fff" }}>
          <Typography variant="p" sx={{ fontSize: "18px" }} lineHeight="30px">
            <span>&#128073;</span> Hello, My name is Divyesh vyas.student of
            computer engineering at government engineering college gandhinagar.
            <br></br>
            <br></br> &#128073; I'm a web developer and competitive programming
            enthusiast. Having strong knowledge of the DSA Profile & Practice in
            Problem-solving. always ready to learn the latest Technology.
            Flexible to switching technologies.
            <br></br>
            <br></br> &#128073; Profficiency in MERN stack development and in
            love with C++.🤩
          </Typography>
        </Grid>
        <Grid item xs={4} align="center">
          <div className="img-border">
            <img
              src="./photo.JPG"
              width="250px"
              height="250px"
              className="about-img"></img>
          </div>
        </Grid>
      </Grid>
    </div>
  );
}

export default Aboutme;
