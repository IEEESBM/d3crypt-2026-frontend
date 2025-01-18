import React from "react";

const Loader = ({ size = 10 }) => {
  return (
    <div>
      <img src="/loader.svg" alt="Loading..." width={`${size}px`} />
    </div>
  );
};

export default Loader;
