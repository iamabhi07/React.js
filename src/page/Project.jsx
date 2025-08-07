import React, { useState, useEffect } from "react";
import { 
  Button, 
  Card, 
  Col, 
  Container, 
  Image, 
  Row, 
  Modal,
  ProgressBar,
  OverlayTrigger,
  Tooltip,
  Badge,
  Tab,
  Tabs,
  Accordion
} from "react-bootstrap";
import { 
  PiLinkBold,
  PiGithubLogo,
  PiEye,
  PiEnvelopeSimple,
  PiStarFill,
  PiClock
} from "react-icons/pi";
import { 
  FaReact,
  FaBootstrap,
  FaNodeJs,
  FaDatabase,
  FaCreditCard,
  FaFire,
  FaPalette,
  FaChartLine,
  FaCode,
  FaServer,
  FaMobileAlt,
  FaCloud
} from "react-icons/fa";
import { 
  SiRedux,
  SiMongodb,
  SiExpress,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss3
} from "react-icons/si";
import { motion } from "framer-motion";
import Header from "./Header";
import Footer from "./Footer";
import "../page/CSS/project.css";

function Project() {
  const [showModal, setShowModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [filteredProjects, setFilteredProjects] = useState([]);

  useEffect(() => {
    setFilteredProjects(
      activeFilter === "all" 
        ? projects 
        : projects.filter(project => project.tech.includes(activeFilter))
    );
  }, [activeFilter]);

  const projects = [
    {
      id: 1,
      title: "Admin Panel ",
      img: require("../img/pic-1.png"),
      link: "#",
      github: "#",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      description: "A full-featured e-commerce platform with payment gateway integration, user authentication, and admin dashboard.",
      features: [
        "Product catalog with filters",
        "Shopping cart functionality",
        "User authentication",
        "Payment processing",
        "Order tracking"
      ],
      challenges: [
        "Implementing secure payment processing",
        "Optimizing database queries for performance",
        "Creating responsive product displays"
      ],
      completion: 90,
      date: "2023-06-15",
      rating: 5
    },
    {
      id: 2,
      title: "Task Management App",
      img: require("../img/pic-2.png"),
      link: "#",
      github: "#",
      tech: ["React", "Firebase", "Material UI"],
      description: "A productivity application for managing tasks with drag-and-drop functionality and real-time updates.",
      features: [
        "Task categorization",
        "Drag-and-drop interface",
        "Real-time collaboration",
        "Progress tracking",
        "Mobile responsive"
      ],
      challenges: [
        "Implementing real-time updates",
        "Creating intuitive drag-and-drop UI",
        "Offline functionality"
      ],
      completion: 85,
      date: "2023-03-22",
      rating: 4
    },
    {
      id: 3,
      title: "E-Commerce Website",
      img: require("../img/pic-3.png"),
      link: "#",
      github: "#",
      tech: ["React", "D3.js", "Express", "MongoDB"],
      description: "Analytics dashboard for tracking social media metrics with interactive data visualizations.",
      features: [
        "Data visualization",
        "Custom reporting",
        "User management",
        "API integrations",
        "Real-time updates"
      ],
      challenges: [
        "Creating complex data visualizations",
        "Handling large datasets efficiently",
        "Implementing role-based access"
      ],
      completion: 95,
      date: "2023-09-10",
      rating: 5
    },
    {
      id: 4,
      title: "Social Media Dashboard",
      img: require("../img/pic-4.png"),
      link: "#",
      github: "#",
      tech: ["React", "Bootstrap", "Framer Motion"],
      description: "A modern portfolio website showcasing projects with smooth animations and responsive design.",
      features: [
        "Interactive UI",
        "Project showcase",
        "Responsive layout",
        "Contact form",
        "Dark/light mode"
      ],
      challenges: [
        "Creating performant animations",
        "Implementing responsive design",
        "Optimizing for SEO"
      ],
      completion: 100,
      date: "2023-11-05",
      rating: 4
    },
  ];

  const techIcons = {
    React: <FaReact className="text-info" />,
    Bootstrap: <FaBootstrap className="text-purple" />,
    "Node.js": <FaNodeJs className="text-success" />,
    MongoDB: <SiMongodb className="text-green" />,
    Express: <SiExpress className="text-white" />,
    Stripe: <FaCreditCard className="text-blue" />,
    Firebase: <FaFire className="text-orange" />,
    "Material UI": <FaPalette className="text-primary" />,
    "D3.js": <FaChartLine className="text-danger" />,
    TypeScript: <SiTypescript className="text-blue" />,
    Redux: <SiRedux className="text-purple" />,
    JavaScript: <SiJavascript className="text-warning" />,
    HTML5: <SiHtml5 className="text-orange" />,
    CSS3: <SiCss3 className="text-info" />
  };

  const techFilters = [
    { id: "all", name: "All Projects" },
    { id: "React", name: "React" },
    { id: "Node.js", name: "Node.js" },
    { id: "MongoDB", name: "MongoDB" },
    { id: "Bootstrap", name: "Bootstrap" },
    // { id: "Firebase", name: "Firebase" }
  ];

  const handleShowModal = (project) => {
    setSelectedProject(project);
    setShowModal(true);
  };

  const handleCloseModal = () => setShowModal(false);

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <PiStarFill 
        key={i} 
        className={i < rating ? "text-warning" : "text-secondary"} 
      />
    ));
  };

  return (
    <div className="bg-dark text-white min-vh-100 position-relative">
      <Header />

      <Container className="py-5">
        {/* Hero Section */}
        <Row className="justify-content-center text-center mb-5">
          <Col xs={12} md={10} lg={8}>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="display-4 fw-bold text-uppercase gradient-text mb-3">
                My <span className="text-info">Projects</span>
              </h1>
              <p className="text-success fs-5 py-4">
               Explore my work built with modern web technologies
             </p>
            </motion.div>
          </Col>
        </Row>

        {/* Tech Filter */}
        <Row className="justify-content-center mb-5">
          <Col xs={12} className="d-flex flex-wrap justify-content-center gap-2">
            {techFilters.map(filter => (
              <Button
                key={filter.id}
                variant={activeFilter === filter.id ? "info" : "outline-info"}
                className="rounded-pill px-4"
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.name}
              </Button>
            ))}
          </Col>
        </Row>

        {/* Projects Grid */}
        <Row className="g-4">
          {filteredProjects.map((project, index) => (
            <Col key={project.id} xs={12} sm={6} lg={4}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Card className="bg-dark text-white project-card h-100 border border-secondary border-2 rounded-4 overflow-hidden shadow-lg">
                  <div className="position-relative">
                    <Image
                      src={project.img}
                      alt={project.title}
                      fluid
                      className="w-100 card-image"
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                    <div className="project-overlay d-flex flex-column justify-content-center align-items-center">
                      <h3 className="text-white fw-bold mb-3">{project.title}</h3>
                      <div className="d-flex gap-3 mb-3">
                        {project.tech.slice(0, 4).map((tech, i) => (
                          <OverlayTrigger
                            key={i}
                            placement="top"
                            overlay={<Tooltip>{tech}</Tooltip>}
                          >
                            <span className="tech-icon">
                              {techIcons[tech] || <FaCode />}
                            </span>
                          </OverlayTrigger>
                        ))}
                      </div>
                      <div className="d-flex gap-3">
                        <Button
                          variant="outline-light"
                          className="rounded-pill px-3 d-flex align-items-center gap-2"
                          onClick={() => handleShowModal(project)}
                        >
                          <PiEye size={16} />
                          Details
                        </Button>
                        <Button
                          variant="info"
                          className="rounded-pill px-3 d-flex align-items-center gap-2"
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <PiGithubLogo size={16} />
                          Code
                        </Button>
                      </div>
                    </div>
                  </div>
                  <Card.Body className="d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <h5 className="mb-0">{project.title}</h5>
                      <div className="d-flex">
                        {renderStars(project.rating)}
                      </div>
                    </div>
                    <p className="text-muted small mb-3">{project.description.substring(0, 80)}...</p>
                    <div className="d-flex justify-content-between align-items-center mt-auto">
                      <div className="d-flex gap-2">
                        {project.tech.slice(0, 2).map((tech, i) => (
                          <Badge key={i} bg="secondary" className="text-uppercase">
                            {tech}
                          </Badge>
                        ))}
                        {project.tech.length > 2 && (
                          <Badge bg="dark" className="text-uppercase">
                            +{project.tech.length - 2}
                          </Badge>
                        )}
                      </div>
                      <div className="text-muted small d-flex align-items-center gap-1">
                        <PiClock size={14} />
                        {new Date(project.date).toLocaleDateString()}
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Project Details Modal */}
      <Modal
        show={showModal}
        onHide={handleCloseModal}
        size="lg"
        centered
        className="project-modal"
      >
        {selectedProject && (
          <>
            <Modal.Header closeButton className="bg-dark text-white border-secondary">
              <Modal.Title className="fw-bold">{selectedProject.title}</Modal.Title>
            </Modal.Header>
            <Modal.Body className="bg-dark text-white">
              <Tabs defaultActiveKey="overview" className="mb-4">
                <Tab eventKey="overview" title="Overview">
                  <Row className="mt-3">
                    <Col md={6}>
                      <Image
                        src={selectedProject.img}
                        alt={selectedProject.title}
                        fluid
                        className="rounded-3 mb-3"
                      />
                      <div className="d-flex flex-wrap gap-2 mb-3">
                        {selectedProject.tech.map((tech, i) => (
                          <Badge key={i} bg="secondary" className="text-uppercase d-flex align-items-center gap-1">
                            {techIcons[tech] || <FaCode size={12} />}
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <div className="mb-4">
                        <div className="d-flex justify-content-between mb-2">
                          <span>Project Completion</span>
                          <span>{selectedProject.completion}%</span>
                        </div>
                        <ProgressBar 
                          now={selectedProject.completion} 
                          variant="info"
                        />
                      </div>
                      <div className="d-flex align-items-center gap-3 mb-4">
                        <div>
                          <div className="text-muted small">Date Completed</div>
                          <div className="d-flex align-items-center gap-1">
                            <PiClock size={16} />
                            {new Date(selectedProject.date).toLocaleDateString()}
                          </div>
                        </div>
                        <div>
                          <div className="text-muted small">Rating</div>
                          <div className="d-flex">
                            {renderStars(selectedProject.rating)}
                          </div>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <h5 className="text-info mb-3">Project Description</h5>
                      <p className="mb-4">{selectedProject.description}</p>
                      
                      <h5 className="text-info mb-3">Key Features</h5>
                      <ul className="mb-4">
                        {selectedProject.features.map((feature, i) => (
                          <li key={i}>{feature}</li>
                        ))}
                      </ul>
                    </Col>
                  </Row>
                </Tab>
                <Tab eventKey="challenges" title="Challenges">
                  <div className="mt-3">
                    <h5 className="text-info mb-3">Project Challenges</h5>
                    <Accordion>
                      {selectedProject.challenges.map((challenge, i) => (
                        <Accordion.Item key={i} eventKey={i.toString()} className="bg-dark text-white border-secondary">
                          <Accordion.Header>Challenge #{i+1}</Accordion.Header>
                          <Accordion.Body>
                            {challenge}
                          </Accordion.Body>
                        </Accordion.Item>
                      ))}
                    </Accordion>
                  </div>
                </Tab>
                <Tab eventKey="technologies" title="Technologies">
                  <div className="mt-3">
                    <h5 className="text-info mb-3">Technologies Used</h5>
                    <Row className="g-3">
                      {selectedProject.tech.map((tech, i) => (
                        <Col xs={6} sm={4} key={i}>
                          <Card className="bg-dark text-center border-secondary h-100">
                            <Card.Body className="d-flex flex-column align-items-center">
                              <div className="mb-2" style={{ fontSize: "2rem" }}>
                                {techIcons[tech] || <FaCode />}
                              </div>
                              <Card.Title>{tech}</Card.Title>
                            </Card.Body>
                          </Card>
                        </Col>
                      ))}
                    </Row>
                  </div>
                </Tab>
              </Tabs>
              
              <div className="d-flex gap-3 mt-4">
                <Button
                  variant="outline-info"
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="d-flex align-items-center gap-2"
                >
                  <PiLinkBold size={18} />
                  Live Demo
                </Button>
                <Button
                  variant="info"
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="d-flex align-items-center gap-2"
                >
                  <PiGithubLogo size={18} />
                  View Code
                </Button>
              </div>
            </Modal.Body>
          </>
        )}
      </Modal>

      <Footer />

      {/* Floating CTA */}
      <motion.div
        className="position-fixed bottom-3 end-3"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        whileHover={{ scale: 1.1 }}
      >
        <Button
          variant="info"
          size="lg"
          className="rounded-pill px-4 shadow-lg d-flex align-items-center gap-2"
          href="/contact"
        >
          <PiEnvelopeSimple size={20} />
          Hire Me
        </Button>
      </motion.div>
    </div>
  );
}

export default Project;