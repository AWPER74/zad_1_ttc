import React from "react";
import PropTypes from "prop-types";
import Information from "../Information/Information.jsx";
import Field from "../Field/Field.jsx";

class GameLayout extends React.Component {
  render() {
    const { onRestart } = this.props;

    return (
      <div className="game">
        <h1>Крестики-Нолики</h1>
        <Information />
        <Field />
        <button className="restart-button" onClick={onRestart}>
          Начать заново
        </button>
      </div>
    );
  }
}

GameLayout.propTypes = {
  onRestart: PropTypes.func.isRequired,
};

export default GameLayout;
