import React from 'react';
import Cargando from 'utils/cargando';
import WpSlider from 'wp/slider';
import './styles.less';

function Fondo() {

  var queries = [
    '_embed',
    'filter[album]=fondo-inicio'
  ];

  return (
    <div className='fondo'>
      <WpSlider url='http://admin.emmanozzi.org' type='media' queries={queries} size='full' render='back' debug={true} />
    </div>
  )
}

export default Fondo;
