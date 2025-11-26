"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function SentimentPage() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null); // Pour stocker la réponse du backend
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  // Petite sécurité niveau "débutant" : vérifier si le token existe au chargement
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
    }
  }, [router]);

  const analyzeText = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    const token = localStorage.getItem('token');

    try {
      const response = await fetch('http://127.0.0.1:8000/sentiment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` // Envoi du JWT ici
        },
        body: JSON.stringify({ text: text }), // Adapter selon ce que le backend attend (ex: "text" ou "content")
      });

      if (response.ok) {
        const data = await response.json();
        setResult(data); // On suppose que data contient { sentiment: "...", score: ... }
      } else if (response.status === 401) {
        setError("Session expirée, veuillez vous reconnecter.");
        localStorage.removeItem('token');
        router.push('/login');
      } else {
        setError("Erreur lors de l'analyse.");
      }
    } catch (err) {
      setError("Impossible de contacter le serveur.");
    } finally {
      setLoading(false); // On arrête le chargement quoi qu'il arrive
    }
  };

  return (
    <div style={{ padding: '50px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Analyse de Sentiment</h1>
      
      <form onSubmit={analyzeText}>
        <textarea
          rows="5"
          style={{ width: '100%', marginBottom: '10px' }}
          placeholder="Entrez votre texte ici (anglais ou français)..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
        />
        <br />
        <button type="submit" disabled={loading}>
          {loading ? 'Analyse en cours...' : 'Analyser'}
        </button>
      </form>

      {/* Gestion de l'affichage des États */}
      
      {error && <p style={{ color: 'red', marginTop: '20px' }}>{error}</p>}

      {result && (
        <div style={{ marginTop: '30px', border: '1px solid #ccc', padding: '15px' }}>
          <h3>Résultat :</h3>
          <p><strong>Sentiment :</strong> {result.sentiment || result.label}</p>
          <p><strong>Score de confiance :</strong> {result.score}</p>
        </div>
      )}
    </div>
  );
}