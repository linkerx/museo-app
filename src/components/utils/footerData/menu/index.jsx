import React from 'react';
import WpMenu from 'wp/menu';
import './styles.less';
import './items.less';

function FooterMenu(){
    return (
      <div className='footer-menu' >
        <WpMenu url='https://admin.emmanozzi.org' location='main-menu-location' debug={false} />
      </div>
    )
}

export default FooterMenu;
