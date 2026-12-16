import React from 'react';
import './styles.less';

function MenuTrigger(props) {
  return (
    <div className='close-menu-btn'>
      <button onClick={props.closeMenu}><i className="far fa-times-circle"></i></button>
    </div>
  )
}

export default MenuTrigger;
