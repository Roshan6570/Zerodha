import React from 'react';

function RightSection(
{
  imageUrl,
  ProductName,
  ProductDescription,
  LearnMore,
}
) {
  return ( 
    <div className='container mt-5'>
    <div className='row '>
      <div className='col-6 p-5 mt-5'>
        <h1>{ProductName}</h1>
        <p>{ProductDescription}</p>
        <div>
           <a href={LearnMore}>Learn More</a>
        </div>
       
      </div>
      <div className='col-6 ' >
        <img src={imageUrl} />
      </div>
    </div>
  </div>
   );
}

export default RightSection;