import React from 'react';

function Hero() {
  return ( 
    <div className='container '>
    
    <div className='row p-5 mt-5 border-bottom  text-center' >
      <h1>Pricing</h1>
      <h3 className='text-muted fs-4 mt-2 '>free equity investment and flat ₹20 traday and ₹60 trades</h3>
      </div>


      <div className='row p-5 mt-5 text-center ' >

    <div className='col-4 p-5'>
      <img src='images/pricingequity.svg'/>
      <h1 className='fs-3'>Free equity delivery</h1>
      <h6  className='text-muted mt-4' >All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</h6> 
    </div>

    <div className='col-4 p-5'>
       <img src='images/intradayTrades.svg'/>
       <h1 className='fs-3'>Intraday and F&O trades</h1>
        <h6 className='text-muted mt-4'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</h6>
    </div>

    <div className='col-4 p-5'>
      <img src='images/pricingequity.svg'/>
     <h1 className='fs-3'>Free direct MF
     </h1>
     <h6 className='text-muted mt-4'>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</h6>
     </div>
    
    </div>
    </div>
  
     
   );
}

export default Hero;