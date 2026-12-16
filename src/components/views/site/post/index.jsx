import React from 'react';
import WpItem from 'wp/item';

function WpSitePost(props){
  return (
    <section id='site-post' className={props.type}>
      <WpItem type={props.type} slug={props.match.params.slug} debug={false} />
    </section>
  )
}

export default WpSitePost;
