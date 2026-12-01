import { useState } from "react";
import Intro from "./components/Intro";
import "./App.css";

function App() {
  const [showIntro, setShowIntro] = useState(
    () => sessionStorage.getItem("dorak-intro-seen") !== "true",
  );

  return (
    <main className="min-h-screen overflow-hidden bg-page">
      {showIntro ? (
        <Intro onFinish={() => setShowIntro(false)} />
      ) : (
        <section className="home-placeholder">
          <h1>DORAK</h1>
          <p>أهلاً بك في عالم دورك</p>
        </section>
      )}
    </main>
  );
}

export default App;
