import React from 'react';
import { Link } from 'react-router-dom';
import './styles.less';
import Image from './noimage.jpg';

function Accesos () {
  return (
    <section id='home-inicio-secciones'>
    <h3>Explore nuestra historia de distintas formas</h3>
    <ul className='secciones'>
      <li>
        <img src={Image} />
        <h2><Link to='/periodos'>Periodos</Link></h2>
      </li>
      <li>
        <img src={Image} />
        <h2><Link to='/topicos'>Topicos</Link></h2>
      </li>
      <li>
        <img src={Image} />
        <h2><Link to='/escuela'>Escuela</Link></h2>
      </li>
    </ul>
    </section>
  )
}

export default Accesos;
