import React from 'react';
import { Link } from 'react-router-dom';
import './styles.less';

function FooterTitle() {
  return (
    <div className="site-title">
      <Link to="https://www.bancoprovincia.com.ar" target="_blank">
        <div className="logo"></div>
      </Link>
      <div className="title">
        <div className="emma">
            <Link to='/' title="Museo Emma Nozzi">Museo Emma Nozzi</Link>
        </div>
        <div className="bapro">
            <Link to="http://museobancoprovincia.com" target="_blank">Banco Provincia de Buenos Aires</Link>
        </div>
      </div>
    </div>
  )
}

export default FooterTitle;
