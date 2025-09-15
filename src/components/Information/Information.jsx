import React from "react";
import { connect } from "react-redux";
import InformationLayout from "./InformationLayout.jsx";

class Information extends React.Component {
  render() {
    const { isDraw, isGameEnded, winner, currentPlayer } = this.props;

    let status;
    if (isDraw) {
      status = "Ничья";
    } else if (isGameEnded) {
      status = `Победа: ${winner}`;
    } else {
      status = `Ходит: ${currentPlayer}`;
    }

    return <InformationLayout status={status} />;
  }
}

const mapStateToProps = (state) => ({
  isDraw: state.isDraw,
  isGameEnded: state.isGameEnded,
  winner: state.winner,
  currentPlayer: state.currentPlayer,
});

export default connect(mapStateToProps)(Information);
