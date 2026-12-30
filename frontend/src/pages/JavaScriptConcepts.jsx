import { useState } from "react";

function JavaScriptConcepts() {
  const [showVar, setShowVar] = useState(false);
  const [showTDZ, setShowTDZ] = useState(false);
  const [showFunction, setShowFunction] = useState(false);

  // Demonstration 1: var hoisting
  function demonstrateVarHoisting() {
    console.log("Before declaration:", a);
    var a = 10;
    console.log("After declaration:", a);
  }

  // Demonstration 2: let and const Temporal Dead Zone
  function demonstrateTDZ() {
    try {
      console.log(value);
      let value = 20;
    } catch (error) {
      console.log("let TDZ:", error.message);
    }

    try {
      console.log(price);
      const price = 100;
    } catch (error) {
      console.log("const TDZ:", error.message);
    }
  }

  // Demonstration 3: Function declaration hoisting
  function demonstrateFunctionHoisting() {
    greet();

    function greet() {
      console.log("Hello SRK Solar!");
    }
  }

  return (
    <div style={{ padding: "40px", maxWidth: "900px", margin: "auto" }}>
      <h1>JavaScript Hoisting Demonstration</h1>

      <p>
        This page demonstrates how JavaScript handles variable and function
        declarations during execution.
      </p>

      <section>
        <h2>1. var Hoisting</h2>
        <p>
          A var declaration is hoisted and initialized with undefined.
          Its assignment happens when execution reaches that statement.
        </p>

        <pre>
          {`console.log(a); // undefined
var a = 10;`}
        </pre>

        <button onClick={() => {
          demonstrateVarHoisting();
          setShowVar(true);
        }}>
          Run var Example
        </button>

        {showVar && <p>Check the browser console for the output.</p>}
      </section>

      <section>
        <h2>2. let and const - Temporal Dead Zone</h2>
        <p>
          let and const declarations are hoisted, but cannot be accessed
          before initialization. This period is called the Temporal Dead Zone.
        </p>

        <pre>
          {`console.log(value);
let value = 20; // ReferenceError`}
        </pre>

        <button onClick={() => {
          demonstrateTDZ();
          setShowTDZ(true);
        }}>
          Run TDZ Example
        </button>

        {showTDZ && <p>Check the browser console for the ReferenceError messages.</p>}
      </section>

      <section>
        <h2>3. Function Declaration Hoisting</h2>
        <p>
          Function declarations are fully hoisted, so they can be called
          before their declaration in the same scope.
        </p>

        <pre>
          {`greet();

function greet() {
  console.log("Hello SRK Solar!");
}`}
        </pre>

        <button onClick={() => {
          demonstrateFunctionHoisting();
          setShowFunction(true);
        }}>
          Run Function Example
        </button>

        {showFunction && <p>Check the browser console for the output.</p>}
      </section>
    </div>
  );
}

export default JavaScriptConcepts;