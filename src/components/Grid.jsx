import React from 'react'
import Grid1 from '../assets/grid1.png';
import grid2 from '../assets/grid2.png';
import Grid3 from '../assets/grid3.png';
import grid5 from '../assets/grid5.png';
import grid6 from '../assets/grid6.png';
const Grid = () => {
  return (
    <div>
      <div className='grid-box'>
        <div >
          <a href='#'><img src={Grid1} alt="" height="270px" width="550px"/></a>
        </div>
        <div>
          <a href='#'><img src={grid2} alt="" height="270px" width="550px"/></a>
        </div>
      </div>

       <div className='grid-box'>
        <div >
          <a href='#'><img src={Grid3} alt="" height="176px" width="360px"/></a>
        </div>
        <div>
          <a href='#'><img src={grid5} alt="" height="176px" width="360px"/></a>
        </div>
         <div>
          <a href='#'><img src={grid6} alt="" height="176px" width="360px"/></a>
        </div>
      </div>
    </div>
  )
}

export default Grid
