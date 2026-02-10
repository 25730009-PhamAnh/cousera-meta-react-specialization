import {
  useState,
  useRef
} from "react";
import "./App.css";

function App() {
  const inputRef = useRef(null);
  const [result, setResult] = useState(0);

  function plus(e) {
    e.preventDefault();
    const input = Number(inputRef.current.value);
    setResult((result) => result + input);
  }

  function minus(e) {
    e.preventDefault();
    const input = Number(inputRef.current.value);
    setResult((result) => result - input);
  }

  function times(e) {
    e.preventDefault();
    const input = Number(inputRef.current.value);
    setResult((result) => result * input);
  }

  function divide(e) {
    e.preventDefault();
    const input = Number(inputRef.current.value);
    if (input === 0) {
      alert("Cannot divide by zero!");
      return;
    }
    setResult((result) => result / input);
  }

  function resetInput(e) {
    e.preventDefault();
    inputRef.current.value = "";
    inputRef.current.focus();
  }

  function resetResult(e) {
    e.preventDefault();
    setResult(0);
  }

  function resetAll(e) {
    e.preventDefault();
    setResult(0);
    inputRef.current.value = "";
    inputRef.current.focus();
  }

  return (
    <div className="App">
      <div>
        <h1>Simplest Working Calculator</h1>
      </div>
      <form>
        <p className="result">
          {Number.isInteger(result) ? result : result.toFixed(2)}
        </p>
        <input
          pattern="[0-9]"
          ref={inputRef}
          type="number"
          placeholder="Type a number"
          aria-label="Number input"
          defaultValue={0}
        />
        <button onClick={plus} aria-label="Add">add</button>
        <button onClick={minus} aria-label="Subtract">subtract</button>
        <button onClick={times} aria-label="Multiply">multiply</button>
        <button onClick={divide} aria-label="Divide">divide</button>
        <button onClick={resetInput} aria-label="Reset input">reset input</button>
        <button onClick={resetResult} aria-label="Reset result">reset result</button>
        <button onClick={resetAll} aria-label="Reset all">reset all</button>
      </form>
    </div>
  );
}

export default App; 
