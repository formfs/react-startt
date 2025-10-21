import { useState } from "react";

function MonBouton({ count, gererPropClick }) {
  return (
  <button onClick={gererPropClick}>Bouton clické {count} fois.</button>
  );
}

function App() {
  const [count, setCount] = useState(0);

  function gererClick() {
    setCount(count + 1);
  }

  return (
    <>
      <h1>Hooks : useState</h1>
      <MonBouton count={count} gererPropClick={gererClick} />
      <MonBouton count={count} gererPropClick={gererClick} />
    </>
  );
}

export default App;
