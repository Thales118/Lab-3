import React from 'react';
import PropTypes from 'prop-types';

// Component Card nhận props: title và children
function Card({ title, children }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <hr />
      {children}
    </div>
  );
}

// PropTypes validation
Card.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

export default Card;
