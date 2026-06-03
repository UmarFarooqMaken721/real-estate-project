import React from 'react'

import 'bootstrap/dist/css/bootstrap.min.css'
import "./index.css"
function App() {


  return (
    <div>
     <nav className="navbar navbar-expand-lg " style={{ backgroundColor: '#e6fdff' }}>
      <div className="logo" style={{ margin: "2px" }}>
        <img src="/images/brand_logo.png" alt="Logo" />
      </div>
 <div class="container-fluid ">
    
      <ul class="navbar-nav mx-auto">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">Menu</a>
        </li>
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">About</a>
        </li>
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">Location</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">contact</a>
        </li>
       
        
   
      </ul>
  
  </div>
       <button class="btn btn-outline-danger" type="button "style={{marginRight:"13px"}}>Login</button>
     </nav>


<div className="row ">
  <div className="col-md-6 ">
    <h1 style={{fontSize: '80px', fontWeight: '900',lineHeight: '1',padding: '0 50px',color: '#333'}}>
      YOUR FEET DESERVE THE BEST
    </h1>
    <p className="mt-3" style={{fontSize: '14px', fontWeight: '600', maxWidth: '350px',color: '#666',padding: '0 50px'}}>
        YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH OUR SHOES.
      </p>
      <button class="btn btn-primary mt-4" type="button "style={{marginLeft:"50px"}}>Shop Now</button>
      <button className="btn btn-outline-dark mt-4" style={{marginLeft:"20px"}}>Category</button>
      <p className="mt-4" style={{fontSize: '13px', padding: '0 50px'}}>
        Also Available On
      </p>
       <div className="d-flex gap-2" style={{padding: '0 50px'}}> 
        <img src="/images/flipkart.png " alt="flipkart" height="30"/>
        <img src="/images/amazon.png" alt="amazon" height="30"/>
      </div>
  </div>
  
  <div className="col-md-6">
    <img src="/images/hero-image.png" alt="Hero Image" />
  </div>
</div>

</div>

      
  )
}

export default App
