import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      <h1>Bienvenue sur l'App Sentiment</h1>
      <p>Ceci est la page d'accueil.</p>
      
      {/* Un lien manuel simple et solide */}
      <Link href="/login">
        <button style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>
          Accéder à la connexion
        </button>
      </Link>
    </div>
  );
}