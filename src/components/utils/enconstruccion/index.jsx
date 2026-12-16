import React from 'react';
import WpItemImage from 'wp/item-image';

function EnConstruccion(){
    return (
        <div className='enconstruccion'>
            <WpItemImage src='/public/assets/images/enconstruccion.png' render='back'/>
            <span>ESPACIO EN CONSTRUCCIÓN</span>
        </div>
    )
}

export default EnConstruccion;
