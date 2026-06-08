import React, { useState } from "react";
import { useParams } from "react-router-dom";
import "./PharmaChapters.css";

const chaptersData = {
  "Human Anatomy & Physiology": {
    topics: [
      "Introduction to Human Body",
      "Skeletal System",
      "Muscular System",
      "Cardiovascular System",
      "Lymphatic System",
      "Respiratory System",
      "Digestive System",
      "Nervous System",
      "Sensory Organs",
      "Endocrine System",
      "Urinary System",
      "Reproductive System",
    ],
    content: {
      "Introduction to Human Body": `
        <h3>📘 Introduction to Human Body</h3>
        <p><strong>Anatomy</strong> is the study of body structure...</p>
        <p><strong>Physiology</strong> explains body functions...</p>
        <ul>
          <li>Chemical level</li>
          <li>Cellular level</li>
          <li>Tissue level</li>
          <li>Organ level</li>
          <li>System level</li>
        </ul>
      `,
      "Skeletal System": `
        <h3>🦴 Skeletal System</h3>
        <p>The skeletal system supports the body...</p>
        <ul>
          <li>Long bones</li>
          <li>Flat bones</li>
          <li>Irregular bones</li>
        </ul>
      `,
      "Muscular System": `
        <h3>💪 Muscular System</h3>
        <p>The muscular system allows movement...</p>
      `,
      "Cardiovascular System": `
        <h3>❤️ Cardiovascular System</h3>
        <p>Includes the heart, blood, and blood vessels...</p>
      `,
      "Lymphatic System": `
        <h3>🩸 Lymphatic System</h3>
        <p>Helps in immunity and fluid balance...</p>
      `,
      "Respiratory System": `
        <h3>🌬 Respiratory System</h3>
        <p>Responsible for exchange of gases (O₂ and CO₂)...</p>
      `,
      "Digestive System": `
        <h3>🍽 Digestive System</h3>
        <p>Breaks down food into nutrients for absorption...</p>
      `,
      "Nervous System": `
        <h3>🧠 Nervous System</h3>
        <p>Controls body activities through electrical signals...</p>
      `,
      "Sensory Organs": `
        <h3>👁👂 Sensory Organs</h3>
        <p>Includes eyes, ears, tongue, nose, and skin...</p>
      `,
      "Endocrine System": `
        <h3>🧪 Endocrine System</h3>
        <p>Hormonal regulation of body functions...</p>
      `,
      "Urinary System": `
        <h3>🚽 Urinary System</h3>
        <p>Elimination of waste and regulation of fluid balance...</p>
      `,
      "Reproductive System": `
        <h3>👨‍👩‍👧 Reproductive System</h3>
        <p>Male and female reproductive organs and physiology...</p>
      `,
    },
  },
};

const PharmaChapters = () => {
  const { subjectSlug } = useParams();
  const [selectedTopic, setSelectedTopic] = useState(null);

  const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  const matchedSubject = Object.keys(chaptersData).find(
    (key) => slugify(key) === subjectSlug
  );

  const topics = matchedSubject ? chaptersData[matchedSubject].topics : [];
  const content = matchedSubject ? chaptersData[matchedSubject].content : {};

  return (
    <div className="chapters-layout">
      {/* Sidebar */}
      <aside className="topics-sidebar">
        <h2>📚 Topics</h2>
        <ul>
          {topics.map((chapter, index) => (
            <li key={index}>
              <button
                onClick={() => setSelectedTopic(chapter)}
                className={`chapter-btn ${
                  selectedTopic === chapter ? "active" : ""
                }`}
              >
                {chapter}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Main Content */}
      <main className="chapter-content">
        {selectedTopic ? (
          <div>
            <h2>{selectedTopic}</h2>
            <div dangerouslySetInnerHTML={{ __html: content[selectedTopic] }} />
          </div>
        ) : (
          <p>⬅ Select a topic from the sidebar</p>
        )}
      </main>
    </div>
  );
};

export default PharmaChapters;
