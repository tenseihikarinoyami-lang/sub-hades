/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Arena } from './pages/Arena';
import { Equipment } from './pages/Equipment';
import { Forge } from './pages/Forge';
import { Cosmos } from './pages/Cosmos';
import { Labyrinth } from './pages/Labyrinth';
import { Primordials } from './pages/Primordials';
import { Campaign } from './pages/Campaign';
import { Profile } from './pages/Profile';
import { StarterSelection } from './pages/StarterSelection';
import { Altar } from './pages/Altar';
import { PetHatchery } from './pages/PetHatchery';
import { CosmicTree } from './pages/CosmicTree';
import { Alchemy } from './pages/Alchemy';
import { usePlayerStore } from './store/gameStore';

function RequireStart({ children }: { children: React.ReactNode }) {
  const hasStarted = usePlayerStore(state => state.hasStarted);
  if (!hasStarted) return <Navigate to="/start" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/start" element={<StarterSelection />} />
          <Route path="/" element={<RequireStart><Dashboard /></RequireStart>} />
          <Route path="/arena" element={<RequireStart><Arena /></RequireStart>} />
          <Route path="/campaign" element={<RequireStart><Campaign /></RequireStart>} />
          <Route path="/labyrinth" element={<RequireStart><Labyrinth /></RequireStart>} />
          <Route path="/primordials" element={<RequireStart><Primordials /></RequireStart>} />
          <Route path="/equipment" element={<RequireStart><Equipment /></RequireStart>} />
          <Route path="/forge" element={<RequireStart><Forge /></RequireStart>} />
          <Route path="/cosmos" element={<RequireStart><Cosmos /></RequireStart>} />
          <Route path="/profile" element={<RequireStart><Profile /></RequireStart>} />
          <Route path="/altar" element={<RequireStart><Altar /></RequireStart>} />
          <Route path="/pets" element={<RequireStart><PetHatchery /></RequireStart>} />
          <Route path="/tree" element={<RequireStart><CosmicTree /></RequireStart>} />
          <Route path="/alchemy" element={<RequireStart><Alchemy /></RequireStart>} />
        </Routes>
      </Layout>
    </Router>
  );
}

