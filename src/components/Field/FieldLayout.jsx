import React from "react";
import PropTypes from "prop-types";

class FieldLayout extends React.Component {
  render() {
    const { field, onCellClick } = this.props;

    return (
      <div className="field">
        {field.map((cell, index) => (
          <button
            key={index}
            className="cell"
            onClick={() => onCellClick(index)}
            disabled={cell !== ""}
          >
            {cell}
          </button>
        ))}
      </div>
    );
  }
}

FieldLayout.propTypes = {
  field: PropTypes.arrayOf(PropTypes.string).isRequired,
  onCellClick: PropTypes.func.isRequired,
};

export default FieldLayout;
