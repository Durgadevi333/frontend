// example of useParams()

import { useParams } from "react-router-dom";

function Dummy() {
  const { name } = useParams();

  return <h1>Hello, {name}!</h1>;
}

export default Dummy;
