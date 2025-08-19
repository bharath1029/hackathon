import React from 'react';
 
function Card({ title, h, para1, para2, button1, button2, img}) {
  return (

      <div className="container">
        
       
        <div className='content'>
          <h2 className="title">{title}</h2>
          <h2 className="h">{h}</h2>
          <p className="para1">{para1}</p>
          <p className="para2">{para2}</p>
          {/* <div className='btn'>
            <button className="btn1">{button1}</button>
            <button className="btn2">{button2}</button>
          </div> */}
          
        </div>
        <div className="card-img">
          <img className="img" src={img} alt={title} />
        </div>
      </div>

  );
}


export default Card;