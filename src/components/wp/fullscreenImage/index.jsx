import React from 'react';
import ReactDOM from 'react-dom';
import FullModal from './fullmodal';
import './styles.less';

function FullscreenImage(props) {
  //console.log(props.modalContainer,props.imageSrc);

  var desc = 'Sin descripcion';
  if(props.desc){
    desc = props.desc;
  }

  return (
    <div className='open-trigger' onClick={() => {FullModal.openFull(props.modalContainer,props.imageSrc,desc)}} >
      <i className="fas fa-expand"></i>
    </div>
  )
}

export default FullscreenImage;
