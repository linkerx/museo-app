import React from 'react';
import WpList from 'wp/list';

function WpSiteArchive(props){
  return (
    <section id='site-archive' className={props.type}>
      <WpList type={props.type} />
    </section>
  )
}

export default WpSiteArchive;
