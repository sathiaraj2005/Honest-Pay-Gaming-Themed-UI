"use client";
import React, { useState } from "react";
import styled, { keyframes } from "styled-components";
import {Link} from "react-router-dom";



// Lift-up animation
const liftUp = keyframes`
  0% {
    transform: translateY(50px);
    opacity: 0;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
  }
`;

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => setShowPassword((prev) => !prev);

  return (
    <StyledWrapper>
      <form className="form">
        <div className="flex-column">
          <label>Name </label>
        </div>
        <div className="inputForm">
          <svg height={60} viewBox="0 -9 32 32" width={40} xmlns="http://www.w3.org/2000/svg">
            <g id="Layer_3" data-name="Layer 3">
              <path d="M6 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m-5 6s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zM11 3.5a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 0 1h-4a.5.5 0 0 1-.5-.5m.5 2.5a.5.5 0 0 0 0 1h4a.5.5 0 0 0 0-1zm2 3a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1zm0 3a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1z" />
            </g>
          </svg>
          <input type="text" className="input" placeholder="Enter your Name" />
        </div>

        <div className="flex-column">
          <label>Email </label>
        </div>
        <div className="inputForm">
          <svg height={20} viewBox="0 0 32 32" width={20} xmlns="http://www.w3.org/2000/svg">
            <g id="Layer_3" data-name="Layer 3">
              <path d="m30.853 13.87a15 15 0 0 0 -29.729 4.082 15.1 15.1 0 0 0 12.876 12.918 15.6 15.6 0 0 0 2.016.13 14.85 14.85 0 0 0 7.715-2.145 1 1 0 1 0 -1.031-1.711 13.007 13.007 0 1 1 5.458-6.529 2.149 2.149 0 0 1 -4.158-.759v-10.856a1 1 0 0 0 -2 0v1.726a8 8 0 1 0 .2 10.325 4.135 4.135 0 0 0 7.83.274 15.2 15.2 0 0 0 .823-7.455zm-14.853 8.13a6 6 0 1 1 6-6 6.006 6.006 0 0 1 -6 6z" />
            </g>
          </svg>
          <input type="text" className="input" placeholder="Enter your Email" />
        </div>

        <div className="flex-column">
          <label>Password </label>
        </div>
        <div className="inputForm">
          <svg height={20} viewBox="-64 0 512 512" width={20} xmlns="http://www.w3.org/2000/svg">
            <path d="m336 512h-288c-26.453125 0-48-21.523438-48-48v-224c0-26.476562 21.546875-48 48-48h288c26.453125 0 48 21.523438 48 48v224c0 26.476562-21.546875 48-48 48zm-288-288c-8.8125 0-16 7.167969-16 16v224c0 8.832031 7.1875 16 16 16h288c8.8125 0 16-7.167969 16-16v-224c0-8.832031-7.1875-16-16-16zm0 0" />
            <path d="m304 224c-8.832031 0-16-7.167969-16-16v-80c0-52.929688-43.070312-96-96-96s-96 43.070312-96 96v80c0 8.832031-7.167969 16-16 16s-16-7.167969-16-16v-80c0-70.59375 57.40625-128 128-128s128 57.40625 128 128v80c0 8.832031-7.167969 16-16 16zm0 0" />
          </svg>
          <input
            type={showPassword ? "text" : "password"}
            className="input"
            placeholder="Enter your Password"
          />
          <svg
            onClick={togglePassword}
            style={{ cursor: "pointer" }}
            viewBox="0 0 576 512"
            height="20"
            width="20"
            xmlns="http://www.w3.org/2000/svg"
          >
            {showPassword ? (
              <path d="M572.52 241.4c-18.5-43.7-70.6-112-140.9-152.2-57.5-34.3-123-55.2-191.6-55.2S98.4 54.9 40.9 89.2c-70.3 41.5-120.4 112.4-138.9 155.1a32 32 0 000 21.4c18.5 43.7 70.6 112 140.9 152.2 57.5 34.3 123 55.2 191.6 55.2s134.1-20.9 191.6-55.2c70.3-41.5 120.4-112.4 138.9-155.1a32 32 0 000-21.4zM288 400c-61.9 0-112-50.1-112-112s50.1-112 112-112 112 50.1 112 112-50.1 112-112 112z" />
            ) : (
              <path d="M572.52 241.4C554 197.7 501.9 129.4 431.6 89.2c-57.5-34.3-123-55.2-191.6-55.2S98.4 54.9 40.9 89.2C-29.4 130.7-79.5 201.6-98 244.3a32 32 0 000 21.4c18.5 43.7 70.6 112 140.9 152.2 57.5 34.3 123 55.2 191.6 55.2s134.1-20.9 191.6-55.2c70.3-41.5 120.4-112.4 138.9-155.1a32 32 0 000-21.4zM288 400c-61.9 0-112-50.1-112-112s50.1-112 112-112 112 50.1 112 112-50.1 112-112 112z" />
            )}
          </svg>
        </div>

        <button className="button-submit">Sign Up</button>


        <p className="p">
          Already have an account? <Link to="/login" className="span">Login</Link>
        </p>


      </form>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #ffffff;

  .form {
    display: flex;
    flex-direction: column;
    gap: 15px;
    width: 400px;
    padding: 40px;
    border-radius: 20px;
    background: rgba(255, 255, 255, 0.25);
    backdrop-filter: blur(15px);
    box-shadow: 0 8px 32px rgba(0,0,0,0.1);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen,
      Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
    animation: ${liftUp} 0.8s ease-out forwards;
  }

  .inputForm {
    border: 1.5px solid rgba(0,0,0,0.1);
    border-radius: 10px;
    height: 50px;
    display: flex;
    align-items: center;
    padding-left: 10px;
    transition: 0.3s ease;
    backdrop-filter: blur(10px);
    background: rgba(255,255,255,0.15);
    position: relative;
  }

  .inputForm:focus-within {
    border: 1.5px solid #2d79f3;
  }

  .input {
    margin-left: 10px;
    border: none;
    outline: none;
    background: transparent;
    color: #000;
    width: 85%;
    height: 100%;
  }

  .button-submit {
    margin-top: 15px;
    height: 50px;
    border-radius: 10px;
    border: none;
    cursor: pointer;
    background: #151717;
    color: white;
    font-weight: 500;
    transition: all 0.15s ease-in-out;
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
  }

  .button-submit:hover {
    background: #252727;
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.25);
  }

  .button-submit:active {
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.15);
    transform: scale(0.98);
  }

  .p {
    text-align: center;
    color: #000;
  }

  .span {
    color: #2d79f3;
    cursor: pointer;
  }
`;

export default Signup;