import React from 'react';
import FooterTitle from './title';
import FooterContact from './contact';
import FooterSocial from './social';
import FooterMenu from './menu';
import FooterFoot from './foot';
import './styles.less';

function FooterData(props){
  return (
    <div className='footer-data'>
        <FooterTitle />
        <FooterSocial />
        <FooterContact />
        <FooterMenu />
        <FooterFoot />
    </div>
  )
}

export default FooterData;
