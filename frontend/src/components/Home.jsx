// src/Pages/Home.jsx
import React from 'react';
import LastYearPapers from '../Pages/LastYearPapers';
import PharmaSubjects from '../Pages/PharmaSubjects'

const Home = () => {
  return (
    <div>
      <PharmaSubjects />
      <LastYearPapers />
    </div>
  );
};

export default Home;
