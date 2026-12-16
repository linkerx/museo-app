import React from 'react';
import WpList from 'wp/list';
import { Link } from 'react-router-dom';
import './styles.less';

function Novedades(){

  var DestQueries = [
    '_embed',
    'categories=21',
    'per_page=3'
  ];

  return (
    <section id='home-novedades' className='parallax-group'>
      <h1>Ultimas Novedades</h1>
      <WpList type='posts' queries={DestQueries} debug={false} imageSize='thumbnail' imageRender='back' template='2' imageLink={true} itemsPerPage={3} />
      <div className='ver-todas'><Link to='/novedades' >Ver todas las novedades</Link></div>
      <div className='clearfix'></div>
    </section>
  )
}

export default Novedades;
