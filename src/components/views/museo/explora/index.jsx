import React from 'react';
import './styles.less';

// Recorrido 3D del museo (agregado en dic. 2023; reconstruido del bundle de producción)
const TOUR = 'https://mpembed.com/show/?m=CL1MEsdcRpH&mpu=271';

class Explora extends React.Component {
  componentDidMount(){
    setTimeout(function(){ this.props.ready(); }.bind(this), 3000);
  }

  render(){
    return (
      <section id='explora'>
        <iframe src={TOUR} title='Recorrido 3D del Museo Emma Nozzi' height='100%' width='100%' allow='fullscreen; xr-spatial-tracking' />
        <a href={TOUR} target='_blank' rel='noopener noreferrer'>Ver en mpmbed.com</a>
      </section>
    )
  }
}

export default Explora;
