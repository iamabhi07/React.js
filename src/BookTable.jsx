import { useState } from "react";
import {Container,Row,Col,Form,Button,Card,Alert,Spinner,} from "react-bootstrap";
import {FaCalendarAlt,FaClock,FaUserFriends,FaPhone,FaEnvelope,} from "react-icons/fa";
import Headers from "./Headers";
import Footer from "./Footer";

function BookTable() {
  const [formData, setFormData] = useState({
    guests: "",
    date: "",
    time: "",
    phone: "",
    email: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      setFormData({
        guests: "",
        date: "",
        time: "",
        phone: "",
        email: "",
        notes: "",
      });
    }, 2000);
  };

  return (
    <>
      <Headers />

      <section className="py-5">
        <Container>
          <Row className="justify-content-center">
            <Col xs={12} md={10} lg={8}>
              <Card className="shadow-lg border-0 rounded-4">
                <Card.Body className="p-4 p-md-5 reservation">
                  <h2 className="text-center mb-4 text-brown fw-bold">
                    Book a Table
                  </h2>

                  {submitted && (
                    <Alert variant="success" className="text-center">
                      Reservation submitted successfully!
                    </Alert>
                  )}

                  <Form onSubmit={handleSubmit}>
                    <Row>
                      <Col md={6} className="mb-3">
                        <Form.Group>
                          <Form.Label>
                            <FaUserFriends className="me-2" /> Guests
                          </Form.Label>
                          <Form.Select
                            name="guests"
                            value={formData.guests}
                            onChange={handleChange}
                            required
                          >
                            <option value="">Choose...</option>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>
                            <option value="6+">6+</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>

                      <Col md={6} className="mb-3">
                        <Form.Group>
                          <Form.Label>
                            <FaCalendarAlt className="me-2" /> Date
                          </Form.Label>
                          <Form.Control
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            required
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Row>
                      <Col md={6} className="mb-3">
                        <Form.Group>
                          <Form.Label>
                            <FaClock className="me-2" /> Time
                          </Form.Label>
                          <Form.Control
                            type="time"
                            name="time"
                            value={formData.time}
                            onChange={handleChange}
                            required
                          />
                        </Form.Group>
                      </Col>

                      <Col md={6} className="mb-3">
                        <Form.Group>
                          <Form.Label>
                            <FaPhone className="me-2" /> Phone
                          </Form.Label>
                          <Form.Control
                            type="tel"
                            name="phone"
                            placeholder="Your phone number"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group className="mb-3">
                      <Form.Label>
                        <FaEnvelope className="me-2" /> Email
                      </Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        placeholder="Your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label>Special Requests</Form.Label>
                      <Form.Control
                        as="textarea"
                        name="notes"
                        rows={3}
                        placeholder="Any special requirements?"
                        value={formData.notes}
                        onChange={handleChange}
                      />
                    </Form.Group>

                    <div className="text-center">
                      <Button
                        type="submit"
                        size="lg"
                        disabled={loading}
                        style={{
                          backgroundColor: "rgba(47, 23, 15, 0.9)",
                          borderColor: "rgba(47, 23, 15, 0.9)",
                          color: "#fff",
                        }}
                      >
                        {loading ? (
                          <>
                            <Spinner animation="border" size="sm" className="me-2" />
                            Booking...
                          </>
                        ) : (
                          "Confirm Reservation"
                        )}
                      </Button>
                    </div>
                  </Form>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <Footer />
    </>
  );
}

export default BookTable;
