
import React from "react";
import {
  Button,
  Card,
  Col,
  Container,
  Image,
  Nav,
  OverlayTrigger,
  Row,
  Tooltip,
} from "react-bootstrap";
import { Typewriter } from "react-simple-typewriter";
import bg from "../img/bg.gif";
import "../page/CSS/Home.css";
import Header from "./Header";
import Footer from "./Footer";
import { PiLinkBold } from "react-icons/pi";
import {
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaJs,
  FaReact,
  FaGitAlt,
} from "react-icons/fa6";
import "animate.css";

function Home() {
  return (
    <div className="bg-dark text-white min-vh-100">
      <Header />
      <Container className="py-5">
        {/* Home Section */}
        <Row className="align-items-center text-center text-md-start">
          <Col xs={12} md={6} className="mb-4 mb-md-0">
            <h1 className="fw-bold">Hi, I'm Abhi Dhanani</h1>
            <h3 className="text-info mt-3">
              <Typewriter
                words={["Full-Stack Developer","MERN Stack Specialist","Frontend Developer","Backend Delevoper"]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </h3>
            <Button
              variant="outline-info"
              size="lg"
              className="mt-4"
              href="/contact"
            >
              Contact Me
            </Button>
          </Col>
          <Col xs={12} md={6} className="d-flex justify-content-center">
            <Image src={bg} alt="Background" className="rounded img-fluid" />
          </Col>
        </Row>
      </Container>

      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Home;

