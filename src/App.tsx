import { Suspense, lazy } from "react";
import "./App.css";

const Scene = lazy(() => import("./components/Scene"));

export function App() {
  return (
    <main className="kage-host">
      <Suspense fallback={<div className="shader-frame shader-frame--boot" aria-hidden="true" />}>
        <Scene />
      </Suspense>
    </main>
  );
}

export default App;
