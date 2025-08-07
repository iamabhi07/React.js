import { Navbar, Nav, Container, Button, Modal, Form } from 'react-bootstrap';
import emailjs from 'emailjs-com';
import '../page/CSS/Header.css';
import { useRef, useState } from 'react';
import { FaHome, FaUser, FaProjectDiagram, FaPhoneAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

function Header() {
  const [show, setShow] = useState(false);
  const form = useRef();

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs.sendForm(
      'service_huqtlnd',
      'template_81gkyxf',
      form.current,
      'l5Lgkphm5U96EYtna'
    ).then(
      () => {
        alert('Email sent successfully!');
        form.current.reset();
        handleClose();
      },
      (error) => {
        alert('Failed to send email.');
        console.log(error.text);
      }
    );
  };

  return (
    <>
      <Navbar expand="lg" bg="dark" variant="dark" sticky="top" className="shadow py-2">
        <Container>
       <h3 class="display-5 fw-normal text-center fancy-ad">AD</h3>

          <Navbar.Toggle aria-controls="navbar-nav" />
          <Navbar.Collapse id="navbar-nav">
            <Nav className="ms-auto align-items-center text-center gap-3">
              <Nav.Link as={Link} to="/"><FaHome className="me-2" />Home</Nav.Link>
              <Nav.Link as={Link} to="/about"><FaUser className="me-2" />About Us</Nav.Link>
              <Nav.Link as={Link} to="/project"><FaProjectDiagram className="me-2" />Projects</Nav.Link>
              <Nav.Link as={Link} to="/contact"><FaPhoneAlt className="me-2" />Contact</Nav.Link>
              <Button variant="outline-primary" onClick={handleShow} className="mt-2 mt-lg-0">
                Download Brochure
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Modal */}
      <Modal show={show} onHide={handleClose} centered>
       <Modal.Header closeButton className='d-flex justify-center align-items-center'>
          <Modal.Title className="text-primary ">Get Brochure</Modal.Title>
        </Modal.Header>
        <div className="text-center pt-3">
         <h3>AD</h3>
        </div>
        <Modal.Body>
          <Form ref={form} onSubmit={sendEmail} className="px-2">
            <Form.Group className="mb-3" controlId="formName">
              <Form.Label>Name  <span style={{color:'red'}}>*</span></Form.Label>
              <Form.Control type="text" name="name" placeholder="Enter your name" required />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formEmail">
              <Form.Label>Email  <span style={{color:'red'}}>*</span></Form.Label>
              <Form.Control type="email" name="email" placeholder="Enter your email" required />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formPhone">
              <Form.Label>Phone  <span style={{color:'red'}}>*</span></Form.Label>
              <Form.Control type="tel" name="phone" placeholder="Enter your phone number" required />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formMessage">
              <Form.Label>Message  <span style={{color:'red'}}>*</span></Form.Label>
              <Form.Control as="textarea" name="message" rows={3} placeholder="Write your message" required />
            </Form.Group>
            <div className="d-grid">
              <Button variant="primary" type="submit">
                Submit
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default Header;
