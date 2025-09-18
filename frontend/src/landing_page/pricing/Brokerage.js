import React from 'react';

function Brokerage() {
  return ( 
    <div className='container '>

      <div className='row p-5 mt-5 text-center  border-top' >

    <div className='col-8 p-5'>
     <a href='' style={{textDecoration:"none"}}> <h3> brokerage calculator</h3></a>
     <ul>
     <li>₹100 per order for futures and options.</li>
      <li>For a non-PIS account, 0.5% or ₹100 per executed order for equity (whichever is lower).</li>
      <li>For a PIS account, 0.5% or ₹200 per executed order for equity (whichever is lower).</li>
     <li>₹500 + GST as yearly account maintenance charges (AMC) charges.</li>

     </ul>
    </div>

    <div className='col-4 p-5'>
     <a href='' style={{textDecoration:"none"}}><h3>list of charges</h3></a>
       </div>

    
    
    
    </div>
    </div>
   );
}

export default Brokerage;