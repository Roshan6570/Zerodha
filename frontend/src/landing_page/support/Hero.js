import React from 'react';

function Hero() {
  return (
    <section className='container-fluid'id='supportHero'>
    <div className=' p-5 'id='supportwrapper'>
      <h4> support Portal</h4>
    <a href=''>Track tickets</a>
    </div>
    <div className='row p-5 '>
    <div className='col-6 p-2'>
      <h3 className='fs-3 p-3 '>Search for an answer or browse help topics to create a ticket</h3>
      <input placeholder='Eg:how do i activate F&O '/><br/>
      <a href=''>Track account opening</a>
      <a href=''>Track segment activation </a>
      <a href=''>Intraday margins </a>
      <a href=''>Kite user manual</a>
    </div>
    <div className='col-6 p-5 '>
    <h1 className='fs-3'>Featured </h1>
    <ol>
      <li> <a href=''>Surveillance measure on scrips - January 2025</a></li>
      <li> <a href=''>Offer for sale (OFS) - January 2025
      </a></li>
    </ol> 
    </div>
   
    </div>
    </section>
    );
}

export default Hero;