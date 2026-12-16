import React from 'react';
import Inicio from './inicio';
import Accesos from './accesos';
import Calendario from './calendario';
import Separador from './separador';
import Novedades from './novedades';
import Info from './info';

import './parallax.less';

function Home(props){
  setTimeout(function(){props.ready()}.bind(this), 1000);
  return (
    <section id='parallax'>
      <Inicio />
      <Accesos />
      <Calendario />
      {/*<Separador />*/}
      <Novedades />
      <Info />
    </section>
  )
}

export default Home;
