import React from "react";
import { connect } from "react-redux";
import { makeMove } from "../../store/actions";
import FieldLayout from "./FieldLayout.jsx";

class Field extends React.Component {
  handleCellClick = (index) => {
    const { field, isGameEnded, isDraw, makeMove } = this.props;

    if (field[index] === "" && !isGameEnded && !isDraw) {
      makeMove(index);
    }
  };

  render() {
    const { field } = this.props;

    return <FieldLayout field={field} onCellClick={this.handleCellClick} />;
  }
}

const mapStateToProps = (state) => ({
  field: state.field,
  isGameEnded: state.isGameEnded,
  isDraw: state.isDraw,
});

const mapDispatchToProps = {
  makeMove,
};

export default connect(mapStateToProps, mapDispatchToProps)(Field);
