
import React from "react";
import { motion } from "framer-motion";
import {
  FaUniversity,
  FaSchool,
  FaGraduationCap,
} from "react-icons/fa";

const AboutMe = () => {
  const cardStyle = {
    background: "rgba(255,255,255,0.05)",
    borderRadius: "14px",
    padding: "1.5rem 2rem",
    border: "1px solid rgba(255,255,255,0.08)",
    boxShadow: "0 0 15px rgba(0,255,200,0.05)",
    display: "flex",
    alignItems: "center",
    gap: "1.2rem",
  };

  const headingStyle = {
    color: "var(--accent)",
    marginBottom: "0.4rem",
    fontSize: "1.25rem",
  };

  const detailStyle = {
    color: "rgba(255,255,255,0.75)",
    marginBottom: "0.2rem",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(circle at top, #0d0d0d, #000)",
        color: "white",
        padding: "3rem 1rem",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        style={{
          width: "100%",
          maxWidth: "1100px",
          textAlign: "left",
          marginTop: "1rem",
          lineHeight: 1.8,
          background: "rgba(255,255,255,0.04)",
          padding: "3rem 3.5rem",
          borderRadius: "18px",
          boxShadow: "0 0 25px rgba(0,255,200,0.08)",
          backdropFilter: "blur(10px)",
        }}
      >
        {/* About Me */}
        <h2
          style={{
            fontSize: "1.9rem",
            marginBottom: "1.2rem",
            background:
              "linear-gradient(90deg, var(--accent), var(--accent-2))",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          About Me
        </h2>

        <p
          style={{
            fontSize: "1.1rem",
            color: "rgba(255,255,255,0.85)",
            marginBottom: "1rem",
          }}
        >
          Hi, I'm <strong>Govind Maskare</strong> — a Computer Science
          Engineering student specializing in{" "}
          <strong>Artificial Intelligence and Machine Learning</strong>.
          I'm passionate about building modern web applications, exploring
          intelligent technologies, and solving real-world problems through code.
        </p>

        <p
          style={{
            fontSize: "1.1rem",
            color: "rgba(255,255,255,0.8)",
            marginBottom: "1rem",
          }}
        >
          I work with the <strong>MERN Stack</strong> and have hands-on
          experience building full-stack applications using React.js,
          Node.js, Express.js, and MongoDB. I also enjoy programming in
          C++ and strengthening my problem-solving skills through Data
          Structures and Algorithms.
        </p>

        <p
          style={{
            fontSize: "1.1rem",
            color: "rgba(255,255,255,0.8)",
          }}
        >
          I believe in continuous learning and turning ideas into practical
          solutions. My goal is to grow as a software developer, contribute
          to impactful projects, and build technology that makes a difference.
        </p>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          style={{ marginTop: "3rem" }}
        >
          <h3
            style={{
              fontSize: "1.6rem",
              marginBottom: "1.5rem",
              background:
                "linear-gradient(90deg, var(--accent), var(--accent-2))",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            Education
          </h3>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.2rem",
            }}
          >
            {/* B.Tech */}
            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 25px rgba(0,255,200,0.15)",
              }}
              transition={{ duration: 0.3 }}
              style={cardStyle}
            >
              <FaUniversity size={40} color="var(--accent)" />

              <div>
                <h4 style={headingStyle}>
                  B.Tech in Computer Science and Engineering
                  (Artificial Intelligence and Machine Learning)
                </h4>

                <p style={detailStyle}>
                  <strong>G H Raisoni College of Engineering</strong> — Nagpur,
                  Maharashtra
                </p>

                <p style={detailStyle}>
                  Currently Pursuing | CGPA: 8.43
                </p>

                <p style={detailStyle}>2023 – 2027</p>
              </div>
            </motion.div>

            {/* HSC */}
            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 25px rgba(0,255,200,0.15)",
              }}
              transition={{ duration: 0.3 }}
              style={cardStyle}
            >
              <FaGraduationCap size={38} color="var(--accent)" />

              <div>
                <h4 style={headingStyle}>
                  Higher Secondary Education (12th Grade)
                </h4>

                <p style={detailStyle}>
                  <strong>Vidya Niketan Jr. College</strong> — Amgaon,
                  Maharashtra
                </p>

                <p style={detailStyle}>
                  Percentage: 80.83%
                </p>

                <p style={detailStyle}>Completed in 2023</p>
              </div>
            </motion.div>

            {/* SSC */}
            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 25px rgba(0,255,200,0.15)",
              }}
              transition={{ duration: 0.3 }}
              style={cardStyle}
            >
              <FaSchool size={36} color="var(--accent)" />

              <div>
                <h4 style={headingStyle}>
                  Secondary Education (10th Grade)
                </h4>

                <p style={detailStyle}>
                  <strong>Vidya Niketan High School</strong> — Amgaon,
                  Maharashtra
                </p>

                <p style={detailStyle}>
                  Percentage: 80%
                </p>

                <p style={detailStyle}>Completed in 2021</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AboutMe;
