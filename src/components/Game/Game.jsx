import React from "react";
import { connect } from "react-redux";
import { restartGame } from "../../store/actions";
import GameLayout from "./GameLayout.jsx";

class Game extends React.Component {
  handleRestart = () => {
    this.props.restartGame();
  };

  render() {
    return <GameLayout onRestart={this.handleRestart} />;
  }
}

const mapDispatchToProps = {
  restartGame,
};

export default connect(null, mapDispatchToProps)(Game);
