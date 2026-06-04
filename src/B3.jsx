import { Button } from "bootstrap";
import { useState } from "react"


function B3() {
    const [number, setNumber] = useState(0);
    const handleTang = () => {
        setNumber(number + 1);
    }
    const handleGiam = () => {
        setNumber(number - 1);
    }
  return (
    <div>
        <h1>{number}</h1>
      <button onClick={handleGiam}>giam</button>
      <button onClick={handleTang}>tang</button>
    </div>
  )
}

export default B3
