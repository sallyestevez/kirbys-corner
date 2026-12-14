import React from "react";
import { Link } from "react-router-dom";

function LearnMoreButton({ to }) {
  return (
    <Link className="button" to={to}>
      <p>Learn More</p>
    </Link>
  );
}

export default LearnMoreButton;
