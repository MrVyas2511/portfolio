import { Typography, Box } from "@mui/material";
import React from "react";
import "./homepage.css";
import Tilt from "react-parallax-tilt";

function Card() {
  const str = [
    "1  class Portfolio {",
    "2      constructor() {",
    "3        this.name = 'Divyesh Vyas';",
    "4        this.traits = ['DSA', 'DEV'];",
    "5        this.age = new Date().getFullYear() - 2001;",
    "6      }",
    "7  }",
  ];
  return (
    <Tilt>
      <Box
        sx={{
          backgroundColor: "rgb(35, 35, 35)",
        }}
        className="card">
        {str.map((line) => (
          <Typography
            sx={{
              color: "#fff",
            }}>
            {line}
          </Typography>
        ))}
      </Box>
    </Tilt>
  );
}

export default Card;
