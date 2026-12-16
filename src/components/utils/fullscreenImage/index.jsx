import React from 'react';
import ReactDOM from 'react-dom';
import FontAwesome from 'utils/font-awesome';
import FullModal from './fullmodal';
import './styles.less';

function FullscreenImage(props) {
  console.log(props.modalContainer,props.imageSrc);
  return (
    <div className='open-trigger' onClick={() => {FullModal.openFull(props.modalContainer,props.imageSrc)}} >
      <FontAwesome name='expand' />
    </div>
  )
}

export default FullscreenImage;
