import React from "react";
import PropTypes from "prop-types";

class InformationLayout extends React.Component {
  render() {
    const { status } = this.props;

    return <div className="status">{status}</div>;
  }
}

InformationLayout.propTypes = {
  status: PropTypes.string.isRequired,
};

export default InformationLayout;
