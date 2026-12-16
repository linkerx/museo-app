import React from 'react';
import WpSlider from 'wp/slider';
import './styles.less';


function Separador() {
  var queries = [
    '_embed',
    'filter[album]=home-separador'
  ];

  var options = {
    pageImgSize: 'full'
  }

  return (
    <section id='home-separador' className='parallax-group'>
      <div className='home-slider-separador'>
        <WpSlider type='media' queries={queries} render='back' options={options} debug={false} />
      </div>
    </section>
  )
}

export default Separador;
