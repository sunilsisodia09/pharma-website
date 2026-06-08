import React, { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import './SearchBar.css';

const searchableData = [
  "Pharmacology",
  "Pharmaceutical Chemistry",
  "Pharmaceutics",
  "Clinical Pharmacy",
  "Pharmacovigilance",
  "Drug Regulatory Affairs",
  "Pharmacy Practice",
  "Pharmaceutical Analysis",
  "Human Anatomy & Physiology",
  "Organic Chemistry",
  "Biochemistry",
  "Pathophysiology",
  "Clinical Research Associate",
  "Hospital Pharmacy",
  "Blood Pressure Measurement",
  "Drug Discovery Process",
  "Pharmacology Certification",
  "Introduction to Human Body",
  "Skeletal System",
  "Muscular System",
  "Pharmaceutical Inorganic Chemistry",
  "Communication Skills",
  "Remedial Biology",
  "Remedial Mathematics",
  "Pharmaceutical Organic Chemistry II",
  "Pharmaceutical Organic Chemistry III",
  "Physical Pharmaceutics I",
  "Physical Pharmaceutics II",
  "Pharmaceutical Microbiology",
  "Environmental Sciences",
  "Computer Applications in Pharmacy",
  "Pharmaceutical Engineering",
  "Pharmaceutical Jurisprudence",
  "Medicinal Chemistry I",
  "Pharmacology I",
  "Pharmacology II",
  "Pharmaceutical Formulation and Industrial Pharmacy",
  "Pharmacognosy and Phytochemistry I",
  "Pharmacognosy and Phytochemistry II",
  "Pharmaceutical Biotechnology",
  "Novel Drug Delivery Systems",
  "Instrumental Methods of Analysis",
  "Industrial Pharmacy II",
  "Pharmaceutical Regulatory Science",
  "Quality Control and Standardization of Herbals",
  "Computer Aided Drug Design",
  "Cell and Molecular Biology",
  "Cosmetic Science",
  "Experimental Pharmacology",
  "Advanced Instrumentation Techniques",
  "Project Work"
]
;



const suggestions = [
  'Pharmacology',
  'Pharmaceutical Chemistry',
  'Pharmaceutics',
  'Clinical Pharmacy',
  'Pharmacovigilance',
  'Drug Regulatory Affairs',
  'Pharmacy Practice',
  'Pharmaceutical Analysis',
   "Project Work",
    "Advanced Instrumentation Techniques"
];

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [index, setIndex] = useState(0);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % suggestions.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (searchTerm.trim() !== '') {
      const results = searchableData.filter(item =>
        item.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFiltered(results);
    } else {
      setFiltered([]);
    }
  }, [searchTerm]);

  const handleClick = (item) => {
    alert(`Navigating to: ${item}`);
    // Add actual navigation if needed
  };

  return (
    <div className="search-container">
      <h1>Welcome! What Pharma Topic Would You Like to Learn?</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder={suggestions[index]}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <FaSearch className="search-icon" />
      </div>

      {filtered.length > 0 && (
        <div className="search-results">
          {filtered.map((item, idx) => (
            <div
              key={idx}
              className="search-item"
              onClick={() => handleClick(item)}
            >
              {item}
            </div>
          ))}
        </div>
      )}

      {searchTerm && filtered.length === 0 && (
        <div className="no-results">No results found for "{searchTerm}"</div>
      )}
    </div>
  );
};

export default SearchBar;
