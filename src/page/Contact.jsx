
import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Spinner,
  Stack,
  Card
} from "react-bootstrap";
import emailjs from "emailjs-com";
import { ToastContainer, toast, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Header from "./Header";
import Footer from "./Footer";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const nameRegex = /^[a-zA-Z\s]{3,}$/;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const validate = () => {
    let tempErrors = {};
    if (!nameRegex.test(formData.name.trim())) {
      tempErrors.name =
        "Name must be at least 3 letters and contain only letters and spaces.";
    }
    if (!emailRegex.test(formData.email.trim())) {
      tempErrors.email = "Please enter a valid email address.";
    }
    if (formData.subject.trim().length < 3) {
      tempErrors.subject = "Subject must be at least 3 characters long.";
    }
    if (formData.message.trim().length < 10) {
      tempErrors.message = "Message must be at least 10 characters long.";
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please fix the errors in the form before submitting.", {
        position: "top-right",
        autoClose: 4000,
        transition: Slide,
      });
      return;
    }

    setLoading(true);

    emailjs
      .send(
        "service_huqtlnd",
        "template_81gkyxf",
        formData,
        "l5Lgkphm5U96EYtna"
      )
      .then(
        () => {
          toast.success("Message sent successfully!", {
            position: "top-right",
            autoClose: 3000,
            transition: Slide,
          });
          setFormData({ name: "", email: "", subject: "", message: "" });
          setErrors({});
          setLoading(false);

          // Scroll to top after successful submit
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
        () => {
          toast.error("Failed to send message. Please try again.", {
            position: "top-right",
            autoClose: 4000,
            transition: Slide,
          });
          setLoading(false);
        }
      );
  };

  return (
    <div className="bg-dark text-white min-vh-100 d-flex flex-column">
      <Header />
      <Container className="py-5 flex-grow-1">
        <ToastContainer />
        <Row className="gy-5">
          <Col lg={6}>
            <Card className="p-4 bg-light text-dark shadow rounded-4">
              <h2 className="mb-3 text-center">Get in Touch</h2>
              <p className="mb-4 text-center">
                I'm open to new opportunities or just a friendly chat. Feel free
                to drop me a message!
              </p>
              <Form noValidate onSubmit={handleSubmit} style={{background:'112240'}}>
                <Form.Group className="mb-3" controlId="formName">
                  <Form.Control
                    type="text"
                    placeholder="Your full name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    isInvalid={!!errors.name}
                    disabled={loading}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.name}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formEmail">
                  <Form.Control
                    type="email"
                    placeholder="name@gmail.com"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    isInvalid={!!errors.email}
                    disabled={loading}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.email}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formSubject">
                  <Form.Control
                    type="text"
                    placeholder="Subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    isInvalid={!!errors.subject}
                    disabled={loading}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.subject}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-4" controlId="formMessage">
                  <Form.Control
                    as="textarea"
                    rows={5}
                    placeholder="Write your message here..."
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    isInvalid={!!errors.message}
                    disabled={loading}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.message}
                  </Form.Control.Feedback>
                </Form.Group>

                <div className="d-grid">
                  <Button
                    variant="primary"
                    type="submit"
                    disabled={loading}
                    className="rounded-pill"
                  >
                    {loading ? (
                      <>
                        <Spinner
                          as="span"
                          animation="border"
                          size="sm"
                          className="me-2"
                        />
                        Sending...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </Button>
                </div>
              </Form>
            </Card>
          </Col>

          <Col lg={6}>
            <Card className="p-4 shadow rounded-4 h-100" style={{background:'#0a1e3f',color:'#f0f0f0'}}>
              <h3 className="mb-4 text-center">Contact Info</h3>
              <Stack gap={3} className="fs-6">
                <div>
                  <strong>Email:</strong>{" "}
                  <a
                    href="abhidhanani23@gmail.com"
                    className="text-light text-decoration-none"
                  >
                    abhidhanani23@gmail.com
                  </a>
                </div>
                <div>
                  <strong>Phone:</strong>{" "}
                  <a
                    href="tel:+918160310585"
                    className="text-light text-decoration-none"
                  >
                    +91 81603 10585
                  </a>
                </div>
                <div>
                  <strong>Location:</strong> 31, 2nd floor, Raspan Arcade, near, Raspan Cross Rd, New India Colony, Nikol, Ahmedabad, Gujarat 382350
                </div>
              </Stack>
              <div
                className="mt-4 rounded overflow-hidden"
                style={{ height: "260px" }}
              >
                <iframe
                  title="Google Map - Rosevill Sky"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.2999687791003!2d72.667756374771!3d23.049461715325346!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e8780ccff9aef%3A0x51166b3994210c7b!2sCreative%20Design%20%26%20Multimedia%20Institute%20%7C%20Web%20Development%20Institute%20%7C%20Web%20Design%20Institute%7C%20Mobile%20App%20Development%20Institute!5e0!3m2!1sen!2sin!4v1750425194576!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
      <Footer />
    </div>
  );
}

export default Contact;
