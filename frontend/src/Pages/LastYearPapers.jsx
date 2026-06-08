import React, { useState } from 'react';
import './LastYearPapers.css';

const paperData = {
  "1st Year": {
    2024: [
      { subject: 'Human Anatomy & Physiology', file: '/assets/pharma.pdf' },
      { subject: 'Pharmaceutical Analysis', file: '/papers/2023/pharmaceutical-analysis.pdf' },
      { subject: 'Pharmaceutics', file: '/papers/2023/pharmaceutics.pdf' },
      { subject: 'Pharmaceutical Inorganic Chemistry', file: '/papers/2023/inorganic-chemistry.pdf' },
      { subject: 'Communication Skills', file: '/papers/2023/communication-skills.pdf' },
      { subject: 'Remedial Biology', file: '/papers/2023/remedial-biology.pdf' },
      { subject: 'Remedial Mathematics', file: '/papers/2023/remedial-mathematics.pdf' },
      { subject: 'Pharmacology', file: '/papers/2023/pharmacology.pdf' }
    ],
    2023: [
      { subject: 'Human Anatomy & Physiology', file: '/papers/2023/human-anatomy.pdf' },
      { subject: 'Pharmaceutical Analysis', file: '/papers/2023/pharmaceutical-analysis.pdf' },
      { subject: 'Pharmaceutics', file: '/papers/2023/pharmaceutics.pdf' },
      { subject: 'Pharmaceutical Inorganic Chemistry', file: '/papers/2023/inorganic-chemistry.pdf' },
      { subject: 'Communication Skills', file: '/papers/2023/communication-skills.pdf' },
      { subject: 'Remedial Biology', file: '/papers/2023/remedial-biology.pdf' },
      { subject: 'Remedial Mathematics', file: '/papers/2023/remedial-mathematics.pdf' },
      { subject: 'Pharmacology', file: '/papers/2023/pharmacology.pdf' }
    ]
  },
  "2nd Year": {
    2024: [
      { subject: 'Pharmaceutical Organic Chemistry II', file: '/papers/2023/pharmaceutical-organic-chemistry-2.pdf' },
      { subject: 'Pharmaceutical Organic Chemistry III', file: '/papers/2023/pharmaceutical-organic-chemistry-3.pdf' },
      { subject: 'Physical Pharmaceutics I', file: '/papers/2023/physical-pharmaceutics-1.pdf' },
      { subject: 'Physical Pharmaceutics II', file: '/papers/2023/physical-pharmaceutics-2.pdf' },
      { subject: 'Pharmaceutical Microbiology', file: '/papers/2023/pharmaceutical-microbiology.pdf' },
      { subject: 'Pathophysiology', file: '/papers/2023/pathophysiology.pdf' },
      { subject: 'Environmental Sciences', file: '/papers/2023/environmental-sciences.pdf' },
      { subject: 'Computer Applications in Pharmacy', file: '/papers/2023/computer-applications.pdf' },
      { subject: 'Biochemistry', file: '/papers/2023/biochemistry.pdf' },
      { subject: 'Pharmaceutical Engineering', file: '/papers/2023/pharmaceutical-engineering.pdf' }
    ]
  },
  "3rd Year": {
    2024: [
      { subject: 'Pharmaceutical Jurisprudence', file: '/papers/2021/pharmaceutical-jurisprudence.pdf' },
      { subject: 'Medicinal Chemistry I', file: '/papers/2021/medicinal-chemistry-1.pdf' },
      { subject: 'Pharmacology I', file: '/papers/2021/pharmacology-1.pdf' },
      { subject: 'Pharmacology II', file: '/papers/2021/pharmacology-2.pdf' },
      { subject: 'Industrial Pharmacy', file: '/papers/2021/industrial-pharmacy.pdf' },
      { subject: 'Pharmacognosy and Phytochemistry I', file: '/papers/2021/pharmacognosy-1.pdf' },
      { subject: 'Pharmacognosy and Phytochemistry II', file: '/papers/2021/pharmacognosy-2.pdf' },
      { subject: 'Pharmaceutical Biotechnology', file: '/papers/2021/pharmaceutical-biotechnology.pdf' },
      { subject: 'Pharmacy Practice', file: '/papers/2021/pharmacy-practice.pdf' }
    ]
  },
  "4th Year": {
    2024: [
      { subject: 'Novel Drug Delivery Systems', file: '/papers/2020/novel-drug-delivery-systems.pdf' },
      { subject: 'Instrumental Methods of Analysis', file: '/papers/2020/instrumental-methods-of-analysis.pdf' },
      { subject: 'Industrial Pharmacy II', file: '/papers/2020/industrial-pharmacy-2.pdf' },
      { subject: 'Pharmacy Practice', file: '/papers/2020/pharmacy-practice.pdf' },
      { subject: 'Pharmaceutical Regulatory Science', file: '/papers/2020/pharmaceutical-regulatory-science.pdf' },
      { subject: 'Pharmacovigilance', file: '/papers/2020/pharmacovigilance.pdf' },
      { subject: 'Quality Control of Herbals', file: '/papers/2020/herbal-quality-control.pdf' },
      { subject: 'Computer Aided Drug Design', file: '/papers/2020/computer-aided-drug-design.pdf' },
      { subject: 'Cell and Molecular Biology', file: '/papers/2020/cell-and-molecular-biology.pdf' },
      { subject: 'Cosmetic Science', file: '/papers/2020/cosmetic-science.pdf' },
      { subject: 'Experimental Pharmacology', file: '/papers/2020/experimental-pharmacology.pdf' },
      { subject: 'Advanced Instrumentation Techniques', file: '/papers/2020/advanced-instrumentation-techniques.pdf' },
      { subject: 'Project Work', file: '/papers/2020/project-work.pdf' }
    ]
  }
};

const LastYearPapers = () => {
  const [selectedYearGroup, setSelectedYearGroup] = useState(null);

  const handleGroupClick = (group) => {
    setSelectedYearGroup(selectedYearGroup === group ? null : group);
  };

  return (
    <div className="papers-container">
      <h1>Last Year Question Papers</h1>
      <div className="year-buttons">
        {Object.keys(paperData).map((group) => (
          <div key={group} className="year-block">
            <button
              className="year-button"
              onClick={() => handleGroupClick(group)}
            >
              {group}
            </button>

            {selectedYearGroup === group &&
              Object.keys(paperData[group])
                .sort((a, b) => b - a)
                .map((year) => (
                  <div className="papers-list" key={year}>
                    <h2>{year} Papers</h2>
                    <ul>
                      {paperData[group][year].map((paper, index) => (
                        <li key={index}>
                          <span>{paper.subject}</span>
                          <a
                            href={paper.file}
                            download
                            target="_blank"
                            rel="noopener noreferrer"
                            className="download-button"
                          >
                            Download
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LastYearPapers;
