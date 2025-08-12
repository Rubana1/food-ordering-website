import React from 'react';
import RecommendFoodCart from './RecommendFoodCart';

function RecommendationResults({ results }) {
  // If no results, show a message
  if (!results || results.length === 0) {
    return <p>No recommendations found.</p>;
  }

  return (
    <div>
      <h2>Recommended Recipes</h2>
      
      <RecommendFoodCart results={results} />

        
      
    </div>
  );
}

export default RecommendationResults;

