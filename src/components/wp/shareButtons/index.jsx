import React from 'react';
import {
  FacebookShareButton, TwitterShareButton, WhatsappShareButton, TelegramShareButton, LinkedinShareButton,
  FacebookIcon, TwitterIcon, WhatsappIcon, TelegramIcon, LinkedinIcon,
} from 'react-share';

import './styles.less';

function ShareButtons (props) {

    var seoFullUrl = window.location.href;

    return(
        <section id='share-buttons'>
            <FacebookShareButton url={seoFullUrl} className="share-facebook">
                <FacebookIcon size={30} round />
            </FacebookShareButton>
            <TwitterShareButton url={seoFullUrl} title={props.quote} className="share-twitter">
                <TwitterIcon size={30} round />
            </TwitterShareButton>
            <TelegramShareButton url={seoFullUrl} title={props.quote} className="share-whatsapp">
                <TelegramIcon size={30} round />
            </TelegramShareButton>
            <WhatsappShareButton url={seoFullUrl} title={props.quote} className="share-whatsapp">
                <WhatsappIcon size={30} round />
            </WhatsappShareButton>
            <LinkedinShareButton url={seoFullUrl} title={props.quote} className="share-whatsapp">
                <LinkedinIcon size={30} round />
            </LinkedinShareButton>
        </section>
    )
}

export default ShareButtons;
