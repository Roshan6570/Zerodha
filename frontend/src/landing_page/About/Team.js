import React from 'react';

function Team() {
  return ( 
    <div className='container'>
    <div className='row p-3 mt-5  border-top'>
      <h1 className='fs-2 text-center mt-5 '>People</h1>
    </div>
  


  <div className='row p-3 mt-5  text-muted ' style={{lineHeight:"1.8",fontSize:"1.2em"}}>
  <div className='col-6 p-4 text-center'>
   <img src='images/roshan.jpg' style={{height:"300px", borderRadius:"100%"}}/>
   <h4 className='mt-5'>Roshan Patil</h4>
   <h6>Founder, CEO</h6>
  </div>
  <div className='col-6 p-3 mt-5 mb-0'>
 <p> Roshan patil bootstrapped and founded Zerodha in 2024 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>.
 <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>
 <p>Playing basketball is his zen.</p>
<p>Connect on <a href=''style={{textDecoration:"none"}} >Homepage</a> /<a href=''style={{textDecoration:"none"}}> TradingQnA </a>/ <a href=''style={{textDecoration:"none"}}>Twitter</a></p>
</div>
<div className='row'></div>
</div>
</div>
   );
}

export default Team;