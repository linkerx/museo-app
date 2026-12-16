import React from 'react';
import { Link } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import './styles.less';

function SiteTitle() {
  return (
    <div className="site-title">
      <div className="bapro">
        <NavLink to="/banco-provincia" target="_blank">
          <div className="logo"></div>
        </NavLink>
      </div>
      <div className="title">
        <Link to='/' title="Museo Emma Nozzi">Museo Emma Nozzi</Link>
      </div>
      <div className="subtitle">
        Carmen de Patagones, Buenos Aires, Argentina
      </div>
    </div>
  )
}

export default SiteTitle;
