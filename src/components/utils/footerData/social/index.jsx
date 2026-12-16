import React from 'react';
import { Link } from 'react-router-dom';
import './styles.less';

function FooterSocial() {
  return (
    <div className="footer-social">
      <span>Seguinos en:</span>
      <Link to='https://www.facebook.com/Museo-Emma-Nozzi-Banco-Provincia-184320998269935/'><i className="fab fa-facebook-f"></i></Link>
    </div>
  )
}

export default FooterSocial;
