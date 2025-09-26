// Login.jsx
import React from "react";
import styled from "styled-components";

const Card = () => {
  return (
    <StyledWrapper>
      <div className="card">
        <div className="card__content">
          <h3 className="title">Login</h3>

          <div className="input-box">
            <input type="text" required autoComplete="off" />
            <label>Username</label>
          </div>

          <div className="input-box">
            <input type="password" required autoComplete="off" />
            <label>Password</label>
          </div>

          <a className="codepen-button">
            <span>Submit</span>
          </a>
        </div>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  

  .card {
    width: 320px;
    height: 400px;
    border-radius: 20px;
    padding: 2px;
    position: relative;
    overflow: hidden;
    z-index: 1;
  }

  .card::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 400%;
    height: 100%;
    background: linear-gradient(
      115deg,
      #4fcf70,
      #fad648,
      #a767e5,
      #12bcfe,
      #44ce7b
    );
    background-size: 25% 100%;
    animation: move-border 0.75s linear infinite;
    animation-play-state: paused;
    transform: translateX(-5%);
    transition: transform 0.25s ease-out;
    z-index: -1;
  }

  .card:hover::before {
    animation-play-state: running;
    transform: translateX(0%);
  }

  .card__content {
    background: rgb(5, 6, 45);
    border-radius: 18px;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 25px 20px;
    box-sizing: border-box;
    position: relative;
    z-index: 1;
  }

  .title {
    color: white;
    text-align: center;
    margin-bottom: 15px;
  }

  /* Input با floating label */
  .input-box {
    position: relative;
    width: 100%;
    margin: 1em ;
    display:flex;
    justify-content:center;
    align-items: center
  }

  .input-box input {
    width: 100%;
    padding: 0.9em 0.7em 0.3em 0.7em; /* فضای بالا برای label */
    border-radius: 20px;
    border: 2px solid rgb(141, 109, 255);
    background-color: #05062d;
    color: white;
    font-size: 100%;
    outline: none;
    position: relative;
    z-index: 1;
    transition: 0.3s;
     display:flex;
    justify-content:center;
    align-items: center
  }

  /* Hover/Focus: border RGB ثابت */
  .input-box input:hover,
  .input-box input:focus {
    border: 2px solid transparent;
    background-image: linear-gradient(#05062d, #05062d),
      linear-gradient(
        115deg,
        #4fcf70,
        #fad648,
        #a767e5,
        #12bcfe,
        #44ce7b
      );
    background-origin: padding-box, border-box;
    background-clip: padding-box, border-box;
  }

  /* Label */
  .input-box label {
    position: absolute;
    left: 0.8em;
    top: -30%;
    transform: translateY(-50%);
    color: rgb(200, 200, 200);
    pointer-events: none;
    transition: 0.3s ease all;
    background-color: transparent;
    padding: 0 0.3em;
  }

  /* Floating label وقتی input فوکوس یا دارای مقدار است */
  .input-box input:focus + label,
  .input-box input:valid + label {
    top: -0.6em;
    left: 0.5em;
    background-color: #05062d;
    color: #fff;
    font-size: 0.8em;
    padding: 0 0.3em;
  }

  /* Submit button */
  .codepen-button {
    display: block;
    cursor: pointer;
    color: white;
    position: relative;
    text-decoration: none;
    font-weight: 600;
    border-radius: 20px;
    overflow: hidden;
    padding: 3px;
    isolation: isolate;
    align-self: center;
    width: 100%;
    max-width: 150px;
    text-align: center;
    margin-top: 10px;
     display:flex;
    justify-content:center;
    align-items: center
  }

  .codepen-button::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 400%;
    height: 100%;
    background: linear-gradient(
      115deg,
      #4fcf70,
      #fad648,
      #a767e5,
      #12bcfe,
      #44ce7b
    );
    background-size: 25% 100%;
    animation: move-border 0.75s linear infinite;
    animation-play-state: paused;
    transform: translateX(-5%);
    transition: transform 0.25s ease-out;
    z-index: 0;
    border-radius: 20px;
  }

  .codepen-button:hover::before {
    animation-play-state: running;
    transform: translateX(0%);
  }

  @keyframes move-border {
    to {
      transform: translateX(-25%);
    }
  }

  .codepen-button span {
    position: relative;
    z-index: 1;
    display: block;
    padding: 0.8rem 1.5rem;
    font-size: 1rem;
    background: #000;
    border-radius: 40px;
    width: 100%;
  }
`;

function Login() {
  return <Card />;
}

export default Login;
