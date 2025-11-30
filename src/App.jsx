import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import AIAnalyzer from './pages/AIAnalyzer';
import SimulationEngine from './pages/SimulationEngine';
import VulnerabilityScoring from './pages/VulnerabilityScoring';
import ThreatIntelligence from './pages/ThreatIntelligence';
import InteractiveTraining from './pages/InteractiveTraining';
import IncidentResponse from './pages/IncidentResponse';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features/ai-analyzer" element={<AIAnalyzer />} />
        <Route path="/features/simulation-engine" element={<SimulationEngine />} />
        <Route path="/features/vulnerability-scoring" element={<VulnerabilityScoring />} />
        <Route path="/features/threat-intelligence" element={<ThreatIntelligence />} />
        <Route path="/features/interactive-training" element={<InteractiveTraining />} />
        <Route path="/features/incident-response" element={<IncidentResponse />} />
      </Routes>
    </Router>
  );
}

export default App;
