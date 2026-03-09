import React from 'react';
import './Layout.css';
import { Link, Outlet } from 'react-router-dom'
import Verses from './pages/Verses';


function Layout({id,verse_number}) {
  return (
    <>
      <div className="header">
        <div className="container">
          <nav className="navbar navbar-expand-lg bg-body-tertiary fixed-top">
            <div className="container-fluid">
              <Link className="navbar-brand fw-bold p-3" to="">Bhagavad Gita</Link>
              <ul className="nav justify-content-end">
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    style={{ color: "black" }}
                  >
                    Chapters
                  </a>
                  <ul className="dropdown-menu">
                      <li ><Link className="dropdown-item" to={"/gita/chapter/1"}>Chapter 1</Link></li>
                      <li ><Link className="dropdown-item" to={"/gita/chapter/2"}>Chapter 2</Link></li>
                      <li ><Link className="dropdown-item" to={"/gita/chapter/3"}>Chapter 3</Link></li>
                      <li ><Link className="dropdown-item" to={"/gita/chapter/4"}>Chapter 4</Link></li>
                      <li ><Link className="dropdown-item" to={"/gita/chapter/5"}>Chapter 5</Link></li>
                      <li ><Link className="dropdown-item" to={"/gita/chapter/6"}>Chapter 6</Link></li>
                      <li ><Link className="dropdown-item" to={"/gita/chapter/7"}>Chapter 7</Link></li>
                      <li ><Link className="dropdown-item" to={"/gita/chapter/8"}>Chapter 8</Link></li>
                      <li ><Link className="dropdown-item" to={"/gita/chapter/9"}>Chapter 9</Link></li>
                      <li ><Link className="dropdown-item" to={"/gita/chapter/10"}>Chapter 10</Link></li>  
                      <li ><Link className="dropdown-item" to={"/gita/chapter/11"}>Chapter 11</Link></li>
                      <li ><Link className="dropdown-item" to={"/gita/chapter/12"}>Chapter 12</Link></li>
                      <li ><Link className="dropdown-item" to={"/gita/chapter/13"}>Chapter 13</Link></li>
                      <li ><Link className="dropdown-item" to={"/gita/chapter/14"}>Chapter 14</Link></li>
                      <li ><Link className="dropdown-item" to={"/gita/chapter/15"}>Chapter 15</Link></li>
                      <li ><Link className="dropdown-item" to={"/gita/chapter/16"}>Chapter 16</Link></li>
                      <li ><Link className="dropdown-item" to={"/gita/chapter/17"}>Chapter 17</Link></li>
                      <li ><Link className="dropdown-item" to={"/gita/chapter/18"}>Chapter 18</Link></li>
                     
                   
                  </ul>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/quotes" style={{ color: "black" }}>Quotes</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/about " style={{ color: "black" }}>About Gita</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="" style={{ color: "black" }}>Gita AI</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/donate" style={{ color: "black" }}>Donate</Link>
                </li>
                <li>
                  <form role="search">
                    <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                  </form>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </div>
      <Outlet/>
      <div className="footer bordertop">
        <ul className="nav justify-content-center">
          <li className="nav-item">
            <Link className="nav-link active" aria-current="page" to="">About Us</Link>
          </li>
          <li classNa me="nav-item">
            <Link className="nav-link" to="">App</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="">Bhagavad Gita AI</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="">Acknowledgements</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="">Privacy</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="">Terms</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="">Blog</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="">Donate</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="">API</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link"  >Contact Us</Link>
          </li>
        </ul>
      </div>

      <div className="footerlogo">
        <i className="bi bi-facebook"></i>
        <i className="bi bi-twitter-x"></i>
        <i className="bi bi-github"></i>
      </div>

      <div className="text-center mt-4 bordertop">
        <p className="mt-1" style={{ color: "black" }}>
          &copy; 2025 Copyright:
          <span style={{ color: "rgb(228, 148, 0)" }}> Ved Vyas Foundation.</span> All rights reserved
        </p>
      </div>
    </>
  );
}

export default Layout;