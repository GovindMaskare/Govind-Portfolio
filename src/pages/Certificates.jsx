
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const CERTS = [
  {
    title: "ACM TCET Code Warz '25",
    org: "Thakur College of Engineering and Technology, Mumbai",
    date: "2025",
    achievement: "Participation",
    img: "/certs/codewarz.webp",
  },
  {
    title: "Space Innovation Challenge",
    org: "AXIS'25, VNIT Nagpur",
    date: "2025",
    achievement: "Winner 🏆",
    img: "/certs/axis25.webp",
  },
  {
    title: "Hack A Cause – PRERNA 18.0",
    org: "Ramdeobaba University, Nagpur",
    date: "23 February 2026",
    achievement: "Participation",
    img: "/certs/prerna18.webp",
  },
];

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section className="container" style={{ padding: "40px 0" }}>
      <div
        className="card"
        style={{
          background: "#111",
          borderRadius: 12,
          padding: 24,
        }}
      >
        <h2
          style={{
            fontSize: "1.8rem",
            color: "#fff",
            marginBottom: 4,
          }}
        >
          Certificates & Achievements 🏅
        </h2>

        <p className="lead" style={{ color: "#aaa" }}>
          Events, hackathons and achievements I've been part of.
        </p>

        {/* Certificates Grid */}
        <div
          className="certs-grid"
          style={{
            marginTop: 28,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 20,
          }}
        >
          {CERTS.map((c, idx) => (
            <motion.div
              key={c.title}
              className="cert card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{
                y: -5,
                boxShadow: "0 0 15px rgba(0, 123, 255, 0.3)",
              }}
              style={{
                background: "#1a1a1a",
                borderRadius: 12,
                padding: 16,
                color: "#fff",
              }}
            >
              <img
                src={c.img}
                alt={c.title}
                style={{
                  width: "100%",
                  height: 180,
                  borderRadius: 10,
                  objectFit: "contain",
                  background: "#fff",
                  marginBottom: 12,
                  cursor: "pointer",
                }}
                onClick={() => setSelectedCert(c)}
              />

              <strong style={{ fontSize: 16 }}>
                {c.title}
              </strong>

              <div
                style={{
                  fontSize: 13,
                  color: "#bbb",
                  marginTop: 5,
                }}
              >
                {c.org}
              </div>

              <div
                style={{
                  fontSize: 13,
                  color: "#999",
                  marginTop: 4,
                }}
              >
                {c.date}
              </div>

              <div
                style={{
                  color: c.achievement.includes("Winner")
                    ? "#ffc107"
                    : "#4da3ff",
                  fontSize: 14,
                  fontWeight: 600,
                  marginTop: 8,
                }}
              >
                {c.achievement}
              </div>

              <button
                className="btn"
                onClick={() => setSelectedCert(c)}
                style={{
                  background: "#007bff",
                  border: "none",
                  color: "white",
                  borderRadius: 6,
                  padding: "7px 16px",
                  cursor: "pointer",
                  marginTop: 12,
                }}
              >
                View Certificate
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className="modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.9)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1000,
              padding: 20,
            }}
          >
            <button
              onClick={() => setSelectedCert(null)}
              style={{
                position: "absolute",
                top: 20,
                right: 25,
                background: "#222",
                color: "#fff",
                border: "none",
                borderRadius: "50%",
                width: 42,
                height: 42,
                cursor: "pointer",
              }}
            >
              <X size={24} />
            </button>

            <motion.img
              src={selectedCert.img}
              alt={selectedCert.title}
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: "95%",
                maxHeight: "85vh",
                objectFit: "contain",
                borderRadius: 10,
                background: "#fff",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
