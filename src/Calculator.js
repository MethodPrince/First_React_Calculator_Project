import { useState } from "react";
import Button from "./Button";

function Calculator() {
  const [value, setValue] = useState("");

  const handleClick = (input) => {
    setValue(value + input);
  };

  const clear = () => {
    setValue("");
  };

  const calculate = () => {
    try {
      setValue(eval(value));
    } catch {
      setValue("Error");
    }
  };

  return (
    <div className="calculator">
      <h2 className="title"> Calculator</h2>

      <input type="text" value={value} readOnly />

      <div className="buttons">
        <Button label="7" onClick={() => handleClick("7")} />
        <Button label="8" onClick={() => handleClick("8")} />
        <Button label="9" onClick={() => handleClick("9")} />
        <Button label="÷" onClick={() => handleClick("/")} />

        <Button label="4" onClick={() => handleClick("4")} />
        <Button label="5" onClick={() => handleClick("5")} />
        <Button label="6" onClick={() => handleClick("6")} />
        <Button label="×" onClick={() => handleClick("*")} />

        <Button label="1" onClick={() => handleClick("1")} />
        <Button label="2" onClick={() => handleClick("2")} />
        <Button label="3" onClick={() => handleClick("3")} />
        <Button label="−" onClick={() => handleClick("-")} />

        <Button label="0" onClick={() => handleClick("0")} />
        <Button label="C" onClick={clear} />
        <Button label="=" onClick={calculate} />
        <Button label="+" onClick={() => handleClick("+")} />
      </div>
    </div>
  );
}

export default Calculator;
