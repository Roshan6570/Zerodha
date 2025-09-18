import React from 'react';

function LeftSection({
  imageUrl,
  ProductName,
  ProductDescription,
  tryDemo,
  LearnMore,
  googlePlay,
  appStore,
  }) {
  return (
    <div className='container mt-5'>
      <div className='row '>
        <div className='col-6  ' >
          <img src={imageUrl} />
        </div>
        <div className='col-6 p-5 mt-5'>
          <h1>{ProductName}</h1>
          <p>{ProductDescription}</p>
          <div>
             <a href={tryDemo}>Try Demo</a>
             <a href={LearnMore} style={{marginLeft:"50px"}}>Learn More</a>
          </div>
          <div className='mt-'>
              <a href={googlePlay}><img src='images/googlePlayBadge.svg'/></a>
              <a href={appStore}><img src='images/appstoreBadge.svg'/></a>
          </div>
        </div>
      </div>
    </div>
  );
}


export default LeftSection;