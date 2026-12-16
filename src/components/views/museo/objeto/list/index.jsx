import React from 'react';
import WpList from 'wp/list';
import WpItem from 'wp/item';
import './styles.less';

function Objetos(props){

  if(props.ready){
    setTimeout(function(){props.ready()}, 1000);
  }

  return (
    <section id='objetos'>
      <WpItem type='page' slug='patrimonio-museologico' />
      <WpList type='objeto' imageSize='medium' imageLink={true} />
    </section>
  )
}

export default Objetos;
