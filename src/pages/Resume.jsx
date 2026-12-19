
import React from "react";
import { motion } from "framer-motion";

const skills = [
  "C",
  "C++",
  "JavaScript",
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "HTML",
  "CSS",
  "Bootstrap",
  "EJS",
  "MERN Stack",
  "Git",
  "GitHub",
  "Data Structures",
  "Algorithms",
  "Problem Solving",
];

const projects = [
  {
    title: "LMS Platform",
    desc: "Developed a full-stack Learning Management System with authentication, role-based access and course management using the MERN stack.",
  },
  {
    title: "Wanderlust",
    desc: "Built a full-stack travel platform featuring destination exploration, listing management, CRUD operations and responsive UI.",
  },
  
];

export default function Resume() {
  return (
    <section className="container" style={{ padding: "60px 0" }}>
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          background: "#0b0b0b",
          borderRadius: 16,
          padding: "40px 30px",
          color: "#e5e5e5",
          boxShadow: "0 0 25px rgba(0,153,255,0.1)",
        }}
      >
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            fontSize: 28,
            color: "#00b4ff",
            marginBottom: 12,
          }}
        >
          📄 Resume
        </motion.h2>

        <p style={{ color: "#aaa", marginBottom: 25 }}>
          My academic background, technical skills and professional journey.
        </p>

        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: 20,
            background: "rgba(255,255,255,0.03)",
            padding: "24px 20px",
            borderRadius: 12,
          }}
        >
          <div>
            <h3 style={{ fontSize: 24, color: "#00b4ff", marginBottom: 8 }}>
              👨‍💻 GOVIND KHOWARAM MASKARE
            </h3>

            <p style={{ fontSize: 15, color: "#ccc", marginBottom: 6 }}>
              B.Tech — Computer Science Engineering (AI & ML)
            </p>

            <p style={{ fontSize: 14, color: "#aaa", margin: "4px 0" }}>
              📍 Nagpur, Maharashtra, India
            </p>

            <p style={{ fontSize: 14, color: "#aaa", margin: "4px 0" }}>
              ✉️ govindmaskare20@gmail.com
            </p>

            <p style={{ fontSize: 14, color: "#aaa", margin: "4px 0" }}>
              📞 +91 9373309972
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            style={{
              background: "linear-gradient(135deg, #00b4ff44, #0b0b0b)",
              borderRadius: 12,
              padding: "16px 20px",
              border: "1px solid rgba(255,255,255,0.1)",
              maxWidth: 500,
              fontSize: 14,
              lineHeight: 1.7,
            }}
          >
            <strong style={{ color: "#00b4ff" }}>
              Professional Summary
            </strong>

            <p style={{ marginTop: 6, color: "#ccc" }}>
              Computer Science Engineering student specializing in
              Artificial Intelligence and Machine Learning. Skilled in
              full-stack web development, C++, data structures and
              problem-solving. Interested in building efficient,
              scalable and user-friendly applications.
            </p>
          </motion.div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{
            marginTop: 40,
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 12,
            padding: "20px 24px",
            background: "rgba(255,255,255,0.03)",
          }}
        >
          <h4 style={{ fontSize: 20, color: "#00b4ff", marginBottom: 15 }}>
            🎓 Education
          </h4>

          <div style={{ lineHeight: 1.8 }}>
            <strong>
              B.Tech in Computer Science Engineering (AI & ML)
            </strong>

            <p style={{ color: "#ccc" }}>
              G H Raisoni College of Engineering, Nagpur
            </p>

            <p style={{ color: "#aaa" }}>2023 – 2027</p>

            <p >
              CGPA : 8.43
            </p>

            <div style={{ marginTop: 15 }}>
              <strong>HSC (12th)</strong>
              <p style={{ color: "#aaa" }}>
                Vidya Niketan Jr. College, Amgaon — 80.83% (2023)
              </p>
            </div>

            <div style={{ marginTop: 10 }}>
              <strong>SSC (10th)</strong>
              <p style={{ color: "#aaa" }}>
                Vidya Niketan High School, Amgaon — 80% (2021)
              </p>
            </div>
          </div>
        </motion.div>

        {/* Experience */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          style={{ marginTop: 40 }}
        >
          <h4 style={{ fontSize: 20, color: "#00b4ff", marginBottom: 12 }}>
            💼 Experience
          </h4>

          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              borderRadius: 12,
              padding: 20,
              lineHeight: 1.8,
            }}
          >
            <strong>Web Developer Intern — PMRG Solution</strong>
            <p style={{ color: "#aaa" }}>2026</p>
            <p style={{ color: "#ccc" }}>
              Worked on website development and revamp using modern
              web technologies, reusable React components and
              responsive UI design.
            </p>
          </div>
        </motion.div>

        {/* Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          style={{ marginTop: 40 }}
        >
          <h4 style={{ fontSize: 20, color: "#00b4ff", marginBottom: 15 }}>
            🚀 Projects
          </h4>

          {projects.map((project, index) => (
            <div
              key={project.title}
              style={{
                marginBottom: 15,
                padding: 16,
                background: "rgba(255,255,255,0.03)",
                borderRadius: 10,
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <strong>
                {index + 1}. {project.title}
              </strong>

              <p style={{ color: "#aaa", marginTop: 6, lineHeight: 1.7 }}>
                {project.desc}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          style={{ marginTop: 40 }}
        >
          <h4 style={{ fontSize: 20, color: "#00b4ff", marginBottom: 15 }}>
            ⚙️ Technical Skills
          </h4>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {skills.map((skill) => (
              <motion.span
                key={skill}
                whileHover={{
                  scale: 1.08,
                  backgroundColor: "rgba(0,180,255,0.3)",
                }}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  padding: "7px 13px",
                  borderRadius: 8,
                  fontSize: 13,
                  color: "#ccc",
                }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          style={{ marginTop: 40 }}
        >
          <h4 style={{ fontSize: 20, color: "#00b4ff", marginBottom: 12 }}>
            🏆 Achievements
          </h4>

          <ul style={{ lineHeight: 2, color: "#ccc", paddingLeft: 20 }}>
            <li>Solved 300+ problems on LeetCode.</li>
            <li>Achieved 2★ rating on CodeChef.</li>
            <li>Achieved 2★ rating on HackerRank.</li>
            <li>Winner – Space Innovation Challenge, VNIT Nagpur.</li>
            
          </ul>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 25,
            marginTop: 40,
          }}
        >
          {[
            {
              name: "💻 GitHub",
              link: "https://github.com/GovindMaskare",
            },
            {
              name: "💼 LinkedIn",
              link: "https://www.linkedin.com/in/govind-maskare-056b00293/",
            },
            {
              name: "🏆 LeetCode",
              link: "https://leetcode.com/u/GovindM12/",
            },
          ].map((site) => (
            <motion.a
              key={site.name}
              href={site.link}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.1, color: "#00b4ff" }}
              style={{
                color: "#ccc",
                textDecoration: "none",
                fontSize: 15,
                fontWeight: 500,
              }}
            >
              {site.name}
            </motion.a>
          ))}
        </motion.div>

        {/* PDF Viewer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          style={{
            marginTop: 50,
            borderRadius: 12,
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <iframe
            src="/resume.pdf"
            title="Govind Maskare Resume"
            style={{
              width: "100%",
              height: "650px",
              border: "none",
              background: "#111",
            }}
          />
        </motion.div>

        {/* Download Button */}
        <motion.a
          href="/resume.pdf"
          download="Govind_Maskare_Resume.pdf"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            display: "inline-block",
            marginTop: 20,
            background: "#00b4ff",
            color: "#fff",
            padding: "10px 22px",
            borderRadius: 8,
            textDecoration: "none",
            fontWeight: 500,
            letterSpacing: 0.3,
          }}
        >
          ⬇️ Download Resume
        </motion.a>
      </motion.div>
    </section>
  );
}
