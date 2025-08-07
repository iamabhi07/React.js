import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  Container,
  Row,
  Col,
  Nav,
  Form,
  Button,
  Toast,
  ToastContainer,
} from "react-bootstrap";
import {
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaArrowUp,
  FaPaperPlane,
} from "react-icons/fa";
import { Link as RouterLink } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";

import "../page/CSS/Footer.css";

function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisible = () => {
      const scrolled = document.documentElement.scrollTop;
      setVisible(scrolled > 300);
    };
    window.addEventListener("scroll", toggleVisible);
    return () => window.removeEventListener("scroll", toggleVisible);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <Button
      variant="info"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      style={{
        position: "fixed",
        bottom: "40px",
        right: "20px",
        display: visible ? "inline" : "none",
        borderRadius: "50%",
        padding: "12px 16px",
        zIndex: 1050,
        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        transition: "background-color 0.3s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#0b5ed7")}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "")}
    >
      <FaArrowUp size={20} />
    </Button>
  );
}

function Footer() {
  const [email, setEmail] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [toastVariant, setToastVariant] = useState("success");

  const handleSend = () => {
    const isValid = /^\S+@\S+\.\S+$/.test(email);
    if (!isValid) {
      setToastMsg("Please enter a valid email address.");
      setToastVariant("danger");
    } else {
      setToastMsg("Email submitted successfully!");
      setToastVariant("success");
      setEmail("");
    }
    setShowToast(true);
  };

  return (
    <>
      <footer
        className="modern-footer text-light py-5 mt-5"
        style={{ backgroundColor: "#121212" }}
      >
        <Container>
          <Row className="gy-4 align-items-start">
            <Col md={4} className="mb-4">
              <h2 className="fw-semibold mb-3" style={{ color: "#0d6efd" }}>AD</h2>
              <p
                style={{ fontSize: "0.95rem", color: "#ddd", lineHeight: 1.5 }}
              >
                Passionate FullStack JavaScript Developer crafting responsive,
                user-friendly web interfaces with modern technologies.
              </p>
            </Col>

            <Col md={4}>
              <h5 className="fw-semibold mb-3" style={{ color: "#0d6efd" }}>
                Quick Links
              </h5>
              <Nav className="flex-column">
                <Nav.Link as={RouterLink} to="/" className="text-decoration-none text-light footer-link mb-2">Home</Nav.Link>
                <Nav.Link as={RouterLink} to="/about" className="text-decoration-none text-light footer-link mb-2">About</Nav.Link>
                <Nav.Link as={RouterLink} to="/project" className="text-decoration-none text-light footer-link mb-2">Projects</Nav.Link>
                <Nav.Link as={RouterLink} to="/contact" className="text-decoration-none text-light footer-link mb-2">Contact</Nav.Link>
              </Nav>
            </Col>

            <Col md={4}>
              <h5 className="fw-semibold mb-3" style={{ color: "#0d6efd" }}>
                Stay Connected
              </h5>
              <Form
                className="d-flex mb-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
              >
                <Form.Control
                  type="email"
                  placeholder="Your email"
                  className="me-2"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    backgroundColor: "#1f1f1f",
                    border: "1px solid #333",
                    color: "#eee",
                    boxShadow: "none",
                    transition: "border-color 0.3s",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#0d6efd")}
                  onBlur={(e) => (e.target.style.borderColor = "#333")}
                  required
                />
                <Button
                  type="submit"
                  variant="info"
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    transition: "transform 0.3s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "scale(1.1)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                  aria-label="Send email"
                >
                  <FaPaperPlane />
                </Button>
              </Form>

              <div className="d-flex gap-4 fs-5">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-light">
                  <FaLinkedin />
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-light">
                  <FaGithub />
                </a>
                <a href="mailto:your@email.com" className="text-light">
                  <FaEnvelope />
                </a>
              </div>
            </Col>
          </Row>

          <hr className="border-secondary mt-4" />
          <Row>
            <Col className="text-center small" style={{ color: "#777" }}>
              &copy; {new Date().getFullYear()} Abhi Dhanani. All rights
              reserved.
              <p class="mt-2 text-xs">Built with React</p>
            </Col>
          </Row>
        </Container>

        {/* Toast */}
        <ToastContainer position="bottom-end" className="p-3">
          <Toast
            onClose={() => setShowToast(false)}
            show={showToast}
            delay={3000}
            autohide
            bg={toastVariant}
          >
            <Toast.Body className="text-white">{toastMsg}</Toast.Body>
          </Toast>
        </ToastContainer>
      </footer>

      {/* Scroll Button */}
      <ScrollToTop />
    </>
  );
}

export default Footer;