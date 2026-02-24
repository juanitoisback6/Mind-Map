import React, { useState } from 'react';
import Layout from './components/Layout.jsx';
import StartScreen from './components/StartScreen.jsx';
import useMindMap from './hooks/useMindMap.js';

function App() {
  const [phase, setPhase] = useState('start'); // 'start' | 'map'
  const mindMap = useMindMap();

  function handleStartMap({ question, answer }) {
    mindMap.updateNodeTitle(mindMap.rootId, question || 'Pregunta inicial');
    mindMap.updateNodeText(mindMap.rootId, answer);
    mindMap.selectNode(mindMap.rootId);
    setPhase('map');
  }

  function createDown(parentId, payload) {
    const question = payload?.question || '';
    const answer = payload?.answer || '';

    const newId = mindMap.addDownNode(parentId, question);
    if (!newId) return;
    mindMap.updateNodeTitle(newId, question || 'Pregunta');
    mindMap.updateNodeText(newId, answer);
  }

  function createRight(parentId, payload) {
    const question = payload?.question || '';
    const answer = payload?.answer || '';

    const newId = mindMap.addRightNode(parentId, question);
    if (!newId) return;
    mindMap.updateNodeTitle(newId, question || 'Pregunta');
    mindMap.updateNodeText(newId, answer);
  }

  return (
    <div className="app-root">
      {phase === 'start' ? (
        <StartScreen onStartMap={handleStartMap} />
      ) : (
        <Layout
          nodesById={mindMap.nodesById}
          selectedNodeId={mindMap.selectedNodeId}
          onSelectNode={mindMap.selectNode}
          onCreateDown={createDown}
          onCreateRight={createRight}
        />
      )}
    </div>
  );
}

export default App;

