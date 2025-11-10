import React, { useState, useEffect } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col, Button, Modal } from "react-bootstrap";
import {
  dataabout,
  meta,
  worktimeline,
  skills,
  services,
} from "../../content_option";
import resume from "../../assets/pdf/buddhadev_resume.pdf";
import { motion, useMotionValue, animate, useTransform } from "framer-motion";

export const About = () => {
  const [showPreview, setShowPreview] = useState(false);

  const handlePreviewToggle = () => {
    setShowPreview(!showPreview);
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> About | {meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <motion.div
          className="row mb-5 mt-3 pt-md-3"
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Col lg="8">
            <h1 className="display-4 mb-4">About me</h1>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </motion.div>
        <motion.div
          className="row sec_sp"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        >
          <Col lg="5">
            <h3 className="color_sec py-4">{dataabout.title}</h3>
          </Col>
          <Col lg="7" className="d-flex align-items-center">
            <div>
              <p>{dataabout.aboutme}</p>
            </div>
          </Col>
        </motion.div>
        <motion.div
          className="row sec_sp"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
        >
          <Col lg="5">
            <h3 className="color_sec py-4">Work Timeline</h3>
          </Col>
          <Col lg="7">
            <motion.div
              className="color_sec"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <table className="table caption-top">
                <tbody>
                  {worktimeline.map((data, i) => {
                    return (
                      <tr key={i}>
                        <th scope="row">{data.jobtitle}</th>
                        <td>{data.where}</td>
                        <td>{data.date}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </motion.div>
          </Col>
        </motion.div>
        <motion.div
          className="row sec_sp"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
        >
          <Col lg="5">
            <h3 className="color_sec py-4">Skills</h3>
          </Col>
          <Col lg="7">
            {skills.map((data, i) => {
              const count = useMotionValue(0);
              const rounded = useTransform(count, Math.round);

              useEffect(() => {
                const animation = animate(count, data.value, {
                  duration: 1.5,
                  ease: "easeOut",
                  delay: i * 0.2,
                });
                return animation.stop;
              }, [data.value, i]);

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.2, ease: "easeOut" }}
                >
                  <h3 className="progress-title">{data.name}</h3>
                  <div className="progress">
                    <motion.div
                      className="progress-bar"
                      initial={{ width: "0%" }}
                      animate={{ width: `${data.value}%` }}
                      transition={{ duration: 1.5, delay: i * 0.2, ease: "easeOut" }}
                    >
                      <div className="progress-value">
                        <motion.span>{rounded}</motion.span>%
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </Col>
        </motion.div>
        <motion.div
          className="row sec_sp"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
        >
          <Col lg="5">
            <h3 className="color_sec py-4">Services</h3>
          </Col>
          <Col lg="7">
            {services.map((data, i) => {
              return (
                <motion.div
                  className="service_ py-4"
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                >
                  <h5 className="service__title">{data.title}</h5>
                  <p className="service_desc">{data.description}</p>
                </motion.div>
              );
            })}
          </Col>
        </motion.div>
        <motion.div
          className="row sec_sp"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
        >
          <Col lg="5">
            <h3 className="color_sec py-4">Resume</h3>
          </Col>
          <Col lg="7">
            <div className="color_sec py-4 intro_btn-action d-flex">
              <motion.div
                id="button_p"
                className="ac_btn btn resume-preview-btn me-3"
                onClick={handlePreviewToggle}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="ring one"></div>
                <div className="ring two"></div>
                <div className="ring three"></div>
                {showPreview ? "Close Preview" : "Preview Resume"}
              </motion.div>
              <motion.a
                href={resume}
                download="buddhadev_resume.pdf"
                id="button_h"
                className="ac_btn btn"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Download Resume
                <div className="ring one"></div>
                <div className="ring two"></div>
                <div className="ring three"></div>
              </motion.a>
            </div>
            <Modal
              show={showPreview}
              onHide={handlePreviewToggle}
              size="lg"
              centered
              className="resume-modal"
            >
              <Modal.Header closeButton>
                <Modal.Title>Resume Preview</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <div className="resume-card">
                  <embed
                    src={resume}
                    type="application/pdf"
                    width="100%"
                    height="500px"
                    className="resume-embed"
                  />
                </div>
              </Modal.Body>
            </Modal>
          </Col>
        </motion.div>
      </Container>
    </HelmetProvider>
  );
};