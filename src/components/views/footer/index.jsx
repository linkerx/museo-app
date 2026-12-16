import React from 'react';
import FooterData from 'utils/footerData';
import './styles.less';

function Footer(props) {
  return (
    <footer>
      {props.location.pathname !== "/" &&
        <FooterData />
      }
    </footer>
  )
}

export default Footer;
