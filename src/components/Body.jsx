import React from "react";
import Kanban from "./Kanban";
import { DATA } from "../utils/constants";

const Body = () => {
  return (
    <div>
      <Kanban data={DATA} />
    </div>
  );
};

export default Body;
