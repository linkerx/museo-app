import React from 'react';
import ItemTitle from 'wp/item-title';
import ItemImage from 'wp/item-image';
import renderHTML from 'utils/render-html';
import { Link } from 'react-router-dom';

function PeriodoItem(props) {

  var item_image = '';
  if(props.item.imagenes_dest && props.item.imagenes_dest.length > 1){
    item_image = props.item.imagenes_dest[1].full;
  } else if(props.item._embedded && props.item._embedded['wp:featuredmedia'] && props.item._embedded['wp:featuredmedia'][0] && props.item._embedded['wp:featuredmedia'][0].media_details){
    if(props.item._embedded['wp:featuredmedia'][0].media_details.sizes['medium']){
      item_image = props.item._embedded['wp:featuredmedia'][0].media_details.sizes['medium'].source_url;
    }
  } else if(props.defaultImg) {
    item_image = props.defaultImg;
  }

  var show_fecha_inicio = '';
  if(props.item.inicio_dia){
    show_fecha_inicio += props.item.inicio_dia+"/";
  }
  if(props.item.inicio_mes){
    show_fecha_inicio += props.item.inicio_mes+"/";
  }
  if(props.item.inicio_anio){
    show_fecha_inicio += props.item.inicio_anio;
  }

  var show_fecha_fin = '';
  if(props.item.fin_dia){
    show_fecha_fin += props.item.fin_dia+"/";
  }
  if(props.item.fin_mes){
    show_fecha_fin += props.item.fin_mes+"/";
  }
  if(props.item.fin_anio){
    show_fecha_fin += props.item.fin_anio;
  }


  return(
    <article>
      <div className='list-item-image'>
        <Link to={'/'+props.item.type+'/'+props.item.slug} >
          <ItemImage render='back' src={item_image} linkTo={'/'+props.item.type+'/'+props.item.slug} />
        </Link>
      </div>
      <div className='list-item-content'>
        <div className='date'>
          [<span className='inicio'>{show_fecha_inicio}</span>-<span className='fin'>{show_fecha_fin}</span>]
        </div>
        <ItemTitle title={props.item.title.rendered} linkTo={'/'+props.item.type+'/'+props.item.slug} heading='2' />
        <div className='excerpt'>{renderHTML(props.item.excerpt.rendered)}</div>
      </div>
    </article>
  )
}

export default PeriodoItem;
