import React from 'react';
import FontAwesome from 'utils/font-awesome';
import { modalRoot } from 'utils/modal-root';

export default {
  openFull: function(modalContainer,imageSrc){
    const root = modalRoot(modalContainer);
    const close = () => root.render(<div></div>);
    root.render(
      <div id='fullscreen-image' onClick={close} >
        <div className='modal'>
        </div>
        <div className='img-container' onClick={close} >
          <img src={imageSrc} />
        </div>
        <div className='close-trigger' onClick={close} >
          <FontAwesome name='compress' />
        </div>
      </div>
    );
  }
}
