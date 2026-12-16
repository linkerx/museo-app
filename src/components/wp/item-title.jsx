import React from 'react';
import { Link } from 'react-router-dom';
import renderHTML from 'utils/render-html';

function ItemTitle(props) {
  var heading = 1;
  if(props.heading)
    heading = props.heading

  var CustomTag = 'h'+heading;

  return (
      <CustomTag>
        {props.linkTo != "#"
          ?
          <Link to={props.linkTo}>{renderHTML(props.title)}</Link>
          :
          <span>{renderHTML(props.title)}</span>
        }
      </CustomTag>
  )
}

export default ItemTitle;
