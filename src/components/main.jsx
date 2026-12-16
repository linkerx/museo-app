import React from 'react';
import * as ReactRouter from 'react-router-dom';
var Router = ReactRouter.BrowserRouter;
var Route = ReactRouter.Route;
var Switch = ReactRouter.Switch;

import Home from './views/home';
import Periodos from './views/museo/periodo/list';
import Periodo from './views/museo/periodo/single';
import Topicos from './views/museo/topico/list';
import Topico from './views/museo/topico/single';
import Explora from './views/museo/explora';
import Hecho from './views/museo/hecho';
import Ejes from './views/museo/escuela/list';
import Eje from './views/museo/escuela/single';
import Objetos from './views/museo/objeto/list';
import Objeto from './views/museo/objeto/single';
import WpSite from 'wp/site';
import WpList from 'wp/list';

class Main extends React.Component {

  constructor(props){
    super(props);

    this.state = {
      loading: false
    }

    this.ready = this.ready.bind(this);
  }

  UNSAFE_componentWillReceiveProps(nextProps){
    console.log(nextProps.location.pathname,this.props.location.pathname);
    if(nextProps.location.pathname != this.props.location.pathname){
      if(!this.state.loading){
        console.log("loading");
        this.setState(function(){
          return {
            loading: true
          }
        })
      }
    }
  }

  ready(){
    if(this.state.loading){
      console.log("ready");
      this.setState(function(){
        return {
          loading: false
        }
      })
    }
  }

  render(){
    var mainClass='ready';
    if(this.state.loading){
      mainClass='loading';
    }

    var DestQueries = [
      '_embed',
      'categories=21',
      'per_page=3'
    ];
  

    return (
      <div id='main-wrapper' className={mainClass}>
        <Switch>
          <Route exact path='/' render={ function(props) { return ( <Home {...props} ready={this.ready} /> ) }.bind(this) } />
          <Route exact path='/periodos' render={ function(props) { return ( <Periodos {...props} ready={this.ready} /> ) }.bind(this) } />
          <Route exact path='/periodo/:slug' render={ function(props) { return ( <Periodo {...props} ready={this.ready} /> ) }.bind(this) } />
          <Route exact path='/topicos' render={ function(props) { return ( <Topicos {...props} ready={this.ready} /> ) }.bind(this) } />
          <Route exact path='/explora' render={ function(props) { return ( <Explora {...props} ready={this.ready} /> ) }.bind(this) } />
          <Route exact path='/topico/:slug' render={ function(props) { return ( <Topico {...props} ready={this.ready} /> ) }.bind(this) } />
          <Route exact path='/escuela' render={ function(props) { return ( 
           <WpList type='posts' queries={DestQueries} debug={false} imageSize='thumbnail' imageRender='back' template='2' imageLink={true} itemsPerPage={3} />
          )}} />
          <Route exact path='/escuela/eje/:slug' render={ function(props) { return ( <Eje {...props} ready={this.ready} /> ) }.bind(this) } />
          <Route exact path='/objetos' render={ function(props) { return ( <Objetos {...props} ready={this.ready} /> ) }.bind(this) } />
          <Route exact path='/objeto/:slug' render={ function(props) { return ( <Objeto {...props} ready={this.ready} /> ) }.bind(this) } />
          <Route path='/:slug1/:slug2?/:slug3?' render={ function(props) { return ( <WpSite {...props} ready={this.ready} /> ) }.bind(this) } />
        </Switch>
      </div>
    )
  }
}

export default Main;
