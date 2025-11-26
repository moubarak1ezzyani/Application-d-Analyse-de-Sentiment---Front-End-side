"use client"; // Obligatoire pour utiliser useState et les événements

import { useState } from 'react';
import { useRouter } from 'next/navigation'; // Pour changer de page

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault(); // Empêche le rechargement de la page

    try {
      // Adapter l'URL selon ton backend (ex: port 8000)
      const response = await fetch('http://127.0.0.1:8000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        const data = await response.json();
        
        // C'est ici qu'on stocke le JWT (méthode "stagiaire")
        localStorage.setItem('token', data.access_token); 
        
        alert("Connexion réussie !");
        router.push('/sentiment'); // Redirection vers la page sentiment
      } else {
        alert("Erreur d'identifiants");
      }
    } catch (error) {
      console.error("Erreur serveur:", error);
      alert("Le backend ne répond pas.");
    }
  };

  return (
    <div style={{ padding: '50px', maxWidth: '400px', margin: '0 auto' }}>
      <h1>Connexion</h1>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input
          type="text"
          placeholder="Nom d'utilisateur"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Se connecter</button>
      </form>
    </div>
  );
}