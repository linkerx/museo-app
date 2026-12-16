import React from 'react';
import Cargando from 'utils/cargando';
import WpApi from 'wp/api';
import PeriodoItem from './listItem';
import ListStyleButtons from './listStyleButtons';
import './styles.less';
import './styles_as_icons.less';
import './styles_as_list.less';

class Periodos extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      items: null,
      listStyle: 'icons'
    }
    this.updateItems = this.updateItems.bind(this);
    this.changeStyle = this.changeStyle.bind(this);
  }

  componentDidMount(){
      this.updateItems();
  }

  updateItems(){
    this.setState(function () {
      return {
        items: null,
        listStyle: this.state.listStyle
      }
    });

    var queries = [
      'per_page=99',
      '_embed',
    ];

    var opts = {
      url: null,
      type: 'periodo',
      queries: queries,
      debug: false
    }

    WpApi.getList(opts)
      .then(function(response) {
        var items = response.data;
        this.setState(function () {
          items.sort(function(a,b){
            if(a.inicio < b.inicio) return -1;
            if(a.inicio > b.inicio) return 1;
            return 0;
          });
          setTimeout(function(){this.props.ready()}.bind(this), 1000);
          return {
            items: items,
            listStyle: this.state.listStyle
          }
        });
      }.bind(this));
  }

  changeStyle(newStyle){
    this.setState(function(){
      return {
        items: this.state.items,
        listStyle: newStyle
      }
    });
  }

  render() {
    return (
      <section id="archive-periodos" className={this.state.listStyle}>
        <h1>Períodos</h1>
        <ListStyleButtons changeStyle={this.changeStyle} actualStyle={this.state.listStyle} />
        <div className='list'>
        {!this.state.items
          ?
          this.props.children
          :
          this.state.items.map(function (item, index) {
            return (
              <PeriodoItem key={item.id || index} item={item} defaultImg='public/images/noimage.jpg' />
            )
          }.bind(this))
        }
        </div>
      </section>
    )
  }
}

// TODO: propTypes

export default Periodos;
