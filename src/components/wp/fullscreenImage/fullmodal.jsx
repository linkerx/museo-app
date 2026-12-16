import React from 'react';
import renderHTML from 'utils/render-html';
import { modalRoot } from 'utils/modal-root';

export default {
  openFull: function(modalContainer,imageSrc,desc){
    const root = modalRoot(modalContainer);
    const close = () => root.render(<div></div>);
    root.render(
      <div id='fullscreen-image' onClick={close} >
        <div className='modal'>
        </div>
        <div className='img-container' onClick={close} >
          <img src={imageSrc} />
        </div>
        <div className='descripcion' >
          <span>{renderHTML(desc)}</span>
        </div>
        <div className='close-trigger' onClick={close} >
         <i className="fas fa-compress"></i>
        </div>
      </div>
    );
  }
}
