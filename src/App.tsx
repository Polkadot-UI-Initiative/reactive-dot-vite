import { config } from "../config";
import { ChainProvider, ReactiveDotProvider } from "@reactive-dot/react";
import { StrictMode, Suspense, useState } from "react";

import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Component } from "./component";

export default function App() {
  const [showComponent, setShowComponent] = useState(false);
  return (
    <StrictMode>
      {" "}
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <button onClick={() => setShowComponent(!showComponent)}>
        {showComponent ? "Hide Component" : "Show Component"}
      </button>
      <div className="card">
        {showComponent && (
          <ReactiveDotProvider config={config}>
            <ChainProvider chainId="polkadot">
              <Component />{" "}
            </ChainProvider>
          </ReactiveDotProvider>
        )}
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </StrictMode>
  );
}
