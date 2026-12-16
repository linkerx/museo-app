import React from 'react';
import ReactPaginateModule from 'react-paginate';

// react-paginate es UMD: según el empaquetador el default llega envuelto o no
const ReactPaginate = ReactPaginateModule.default || ReactPaginateModule;
import './styles.less';

function Pagination(props) {


  return (
    <ReactPaginate
      previousLabel={"anterior"}
      nextLabel={"siguiente"}
      breakLabel={<a href="">...</a>}
      breakClassName={"break-me"}
      pageCount={parseInt(props.totalPages)}
      marginPagesDisplayed={2}
      pageRangeDisplayed={3}
      onPageChange={props.handleClick}
      containerClassName={"pagination"}
      subContainerClassName={"pages pagination"}
      activeClassName={"active"}
      forcePage={props.currentPage}
      />
  )
}

export default Pagination;
