import React from "react";
import "./codingprofile.css";
import Button from "@mui/material/Button";
import SendIcon from "@mui/icons-material/Send";
import { Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

function Codingprofile() {
  function handleDelete() {}
  let navigate = useNavigate();
  return (
    <div>
      <Typography
        variant="h4"
        component="div"
        align="center"
        sx={{
          color: "#fff",
          margin: "50px",
        }}>
        Let's Do some code...
      </Typography>
      <section class="window">
        <div class="window-top">
          <div class="window__controls">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <div class="window__title">CodingProfile.cpp</div>
          <Button
            variant="contained"
            endIcon={<SendIcon />}
            size="small"
            onClick={() => {
              navigate("/dsa-profile");
            }}>
            Run
          </Button>
        </div>

        <div class="window-main">
          <ol>
            <li>
              <span class="text">#include</span> &lt;
              <span class="tag">bits/stdc++.h</span>&gt;
            </li>
            <li>
              <span class="text">using namespace std;</span>
            </li>
            <li>
              <br></br>
            </li>
            <li>
              <span class="comment">// Run the code....</span>
            </li>
            <li>
              <br></br>
            </li>
            <li>
              <span class="tag">int main() &#123; </span>
            </li>
            <li>
              <br></br>
            </li>
            <li> &nbsp;&nbsp;&nbsp;&nbsp; // Code starts from here</li>
            <li>
              &nbsp;&nbsp;&nbsp;&nbsp;<span class="tag">cout</span>
              &nbsp;&lt;&lt;
              <span class="text">
                &nbsp; "Let's have a look at my DSA profile!!"
              </span>
            </li>
            <li>
              <br></br>
            </li>
            <li>
              &nbsp;&nbsp;&nbsp;&nbsp;
              <span class="tag">if( isFetching ) &#123; </span>
            </li>
            <li>
              &nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;
              <span class="tag">cout </span>&nbsp;&lt;&lt;
              <span class="text">&nbsp; "Loading...";</span>
            </li>
            <li>
              &nbsp;&nbsp;&nbsp;&nbsp;<span class="tag">} else &#123;</span>
            </li>
            <li>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              <span class="tag">cout </span>&nbsp;&lt;&lt;
              <span class="text">&nbsp; Display_DSAProfile();</span>
            </li>
            <li>
              &nbsp;&nbsp;&nbsp;&nbsp;<span class="tag">}</span>
            </li>
            <li>
              <br></br>
            </li>
            <li>
              &nbsp;&nbsp;&nbsp;&nbsp;<span class="tag">return 0;</span>
            </li>
            <li>
              <br></br>
            </li>
            <li>
              <span class="tag">}</span>
            </li>
          </ol>
        </div>
      </section>
    </div>
  );
}

export default Codingprofile;
