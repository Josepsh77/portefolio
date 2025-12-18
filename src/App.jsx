import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import PageAboutAndSkills from "./pages/PageAboutAndSkills";
import PageProjectsAndGoals from "./pages/PageProjectsAndGoals";
import PageContactAndGame from "./pages/PageContactAndGame";

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <header className="header">
          <Navbar />
          <div className="header-content">
            <h1>Portfolio</h1>
            <p><a href="https://diplomeo.com/formations-metier-pour-devenir-developpeur_web?utm_source=google&utm_medium=cpc&utm_campaign=20785508339&utm_term=155444258606&utm_content=&gad_source=1&gad_campaignid=20785508339&gbraid=0AAAAADzZsBlz72Uh6qjj9sSxZaikLfrqQ&gclid=Cj0KCQiAubrJBhCbARIsAHIdxD8Rg9wZNrcq38HWIOa0LHlbiFOGkMjREtSbWATq9JpbBfHgx7v8gqsaAi-oEALw_wcB" className="link">développeur Web Full-Stack & Passionné par l'IA</a></p>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<PageAboutAndSkills />} />
          <Route path="/projets-objectifs" element={<PageProjectsAndGoals />} />
          <Route path="/contact-jeu" element={<PageContactAndGame />} />
        </Routes>

        <footer className="footer">
          <p>&copy; 2025 Fresney Silue Okendza. Tous droits réservés.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
