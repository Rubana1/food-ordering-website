import React, { useState } from 'react';
import Recommendations from './Recommendations';  
import RecommendationResults from './RecommendationResults';  

const RecommendationPage = () => {
  const [results, setResults] = useState(null);  

  return (
    <div>
      <Recommendations setResults={setResults} />  
      <RecommendationResults results={results} />  
    </div>
  );
};

export default RecommendationPage;
