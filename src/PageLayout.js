import React from 'react';

import FoodCart from './FoodCart';
import Footer from './Footer';


import Slider from'./Slider';

const PageLayout = () => {
 

  // Function to add an item to the cart
  

  return (
    <div>
      <Slider />
      <div className='restaurant-page'>
      <div className="food-cards">
        <FoodCart />
      </div>
      </div>
      <Footer />
    </div>
  );
};

export default PageLayout;
