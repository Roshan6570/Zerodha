import React from 'react';

function Universe() {
  return ( 
   <div className='container'>
    <div className='row text-center'>
     <h1>The Zerodha Universe</h1>
     <p>Extend your trading and investment experience even further with our partner platforms</p>
     <div className='col-4 p-3 mt-5' >
     <img src='images/smallcaseLogo.png'/>
     <p className='text-small text-muted mt-2'>Thematic investing platform
that helps you invest in diversified
baskets of stocks on ETFs</p>
     </div>
     <div className='col-4 p-3 mt-5' >
     <img src='images/sensibullLogo.svg'/>
     <p className='text-small text-muted mt-2'>Options trading platform that lets you
create strategies, analyze positions, and examine
data points like open interest, FII/DII, and more.
</p>
     </div>
     <div className='col-4 p-3 mt-5'>
     <img src='images/zerodhaFundghouse.png'/>
     <p className='text-small text-muted'></p>
     </div>

     <div className='col-4 p-3 mt-5' >
     <img src='images/smallcaseLogo.png'/>
     <p className='text-small text-muted'></p>
     </div>
     <div className='col-4 p-3 mt-5' >
     <img src='images/sensibullLogo.svg'/>
     <p className='text-small text-muted'></p>
     </div>
     <div className='col-4 p-3 mt-5'>
     <img src='images/'/>
     <p className='text-small text-muted'></p>
     </div>
     </div>
   </div>
   );
}

export default Universe ;