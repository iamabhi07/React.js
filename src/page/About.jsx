
import React from "react";
import { Col, Container, Row, Image, Card } from "react-bootstrap";
import Header from "./Header";
import Footer from "./Footer";
import "../page/CSS/about.css" 

function About() {
  return (
    <div className="bg-dark text-white min-vh-100 d-flex flex-column">
      <Header />

      {/* About Us Section */}
      <Container className="py-5 flex-grow-1">
        <Row className="text-center mb-5">
          <Col>
            <h1 className="fw-bold display-5 text-warning animate__animated animate__fadeInDown">
              About Me
            </h1>
            <p className="text-light lead mt-2">
              Get to know me and my journey in web development
            </p>
          </Col>
        </Row>

        <Row className="align-items-center justify-content-center">
          {/* Image Card */}
          <Col
            xs={12}
            md={5}
            className="text-center mb-4 animate__animated animate__fadeInLeft"
          >
            {/* <Card bg="secondary" text="white" className="border-0 shadow rounded-4 p-3"> */}
              <Image
                src={require("../img/ABD.jpg")}
                roundedCircle
                className="mx-auto d-block"
                style={{ width: "250px", height: "250px", objectFit: "cover" }}
                alt="Siddharth Vanecha"
              />
              <Card.Body>
                <Card.Title className="h4 mb-0">Abhi Dhanani</Card.Title>
                <Card.Text className="small text-light mt-1">
                  FullStack Developer
                </Card.Text>
              </Card.Body>
            {/* </Card> */}
          </Col>

          {/* Description */}
          <Col
            xs={12}
            md={7}
            className="animate__animated animate__fadeInRight"
          >
            <div className=" p-4 rounded-4 shadow-sm">
              <p className=" text-light mb-3">
                I'm a passionate FullStack developer skilled in building
                responsive and user-friendly web applications. I specialize in
                HTML5 , CSS3 , Javascript , Redux , Reactjs , Nodejs , Bootstrap and Tailwind CSS.
              </p>
              <p className="text-light">
                I'm committed to continuously learning and growing as a
                developer, staying up to date with the latest technologies and
                best practices. My goal is to create seamless user experiences
                that are both functional and beautiful.
              </p>
              <p className="text-warning fw-semibold mt-3">
                "Code. Create. Conquer."
              </p>
            </div>
          </Col>
        </Row>
      </Container>

      <Footer />
    </div>
  );
}

export default About;
