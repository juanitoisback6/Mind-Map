import React, { useState } from 'react';
import Layout from './components/Layout';
import StartScreen from './components/StartScreen';
import useMindMap from './hooks/useMindMap';

function App() {
  const [phase, setPhase] = useState<'start' | 'map'>('start');
  const mindMap = useMindMap();

  function handleStartMap({ question, answer }: { question: string; answer: string }) {
    mindMap.updateNodeTitle(mindMap.rootId, question || 'Pregunta inicial');
    mindMap.updateNodeText(mindMap.rootId, answer);
    mindMap.selectNode(mindMap.rootId);
    setPhase('map');
  }

  function createDown(parentId: string, payload: { question: string; answer: string }) {
    const question = payload?.question || '';
    const answer = payload?.answer || '';

    const newId = mindMap.addDownNode(parentId, question);
    if (!newId) return;
    mindMap.updateNodeTitle(newId, question || 'Pregunta');
    mindMap.updateNodeText(newId, answer);
  }

  function createRight(parentId: string, payload: { question: string; answer: string }) {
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
