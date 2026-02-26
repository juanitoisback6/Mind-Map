import React, { useState } from 'react';
import mockAi from '../utils/mockAi';

interface StartScreenProps {
  onStartMap: (payload: { question: string; answer: string }) => void;
}

function StartScreen({ onStartMap }: StartScreenProps) {
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleStart() {
    const question = inputValue.trim();
    if (!question) return;

    setIsLoading(true);
    try {
      const answer = await mockAi.ask(question, { mode: 'main' });
      onStartMap({ question, answer });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="start-screen">
      <div className="start-card">
        <h1 className="start-title">Mapa mental</h1>
        <p className="start-subtitle">Escribe tu pregunta inicial para comenzar.</p>

        <textarea
          className="start-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="¿Sobre qué quieres construir el mapa?"
          disabled={isLoading}
        />

        <button
          className="btn btn-primary start-button"
          onClick={handleStart}
          disabled={isLoading || !inputValue.trim()}
        >
          {isLoading ? 'Generando…' : 'Generar'}
        </button>
      </div>
    </div>
  );
}

export default StartScreen;
