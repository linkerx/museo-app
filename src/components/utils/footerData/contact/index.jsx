import React from 'react';
import { NavLink } from 'react-router-dom';
import './styles.less';

function FooterContact(props){
  return(
    <div className='footer-contact'>
      <div className='ubicacion'>
        José Juan Biedma 64, Carmen de Patagones, Buenos Aires, Argentina
      </div>
      <div className='horarios'>
        Lunes a viernes de 10 a 12hs y 15 a 17hs.
      </div>
      <div className='contacto'>
        Tel: 02920-464291 - Email: museoemmanozzi@bpba.com.ar
      </div>
    </div>
  )
}

export default FooterContact;
