export default function Home() {
  const mediasMaroc = [
    {
      nom: "Le360",
      liens: [
        { titre: "📈 Économie", url: "https://fr.le360.ma/economie/" },
        { titre: "🏛️ Politique", url: "https://fr.le360.ma/politique/" },
      ],
    },
    {
      nom: "L'Économiste",
      liens: [
        { titre: "📈 Économie", url: "https://www.leconomiste.com/" },
      ],
    },
    {
      nom: "MAP",
      liens: [
        { titre: "📈 Économie", url: "https://www.mapnews.ma/fr/actualites/economie" },
        { titre: "🏛️ Politique", url: "https://www.mapnews.ma/fr/actualites/politique" },
      ],
    },
  ];

  const mediasInternational = [
    {
      nom: "Reuters",
      liens: [
        { titre: "📈 Economy", url: "https://www.reuters.com/world/" },
        { titre: "🏛️ Politics", url: "https://www.reuters.com/politics/" },
      ],
    },
    {
      nom: "Bloomberg",
      liens: [
        { titre: "📈 Economy", url: "https://www.bloomberg.com/economics" },
      ],
    },
  ];

  return (
    <main>
      <h1>Eco Politique News</h1>

      <p className="description">
        Votre accès rapide aux médias économiques et politiques fiables.
      </p>

      <h2>🇲🇦 Maroc</h2>

      <div className="grid">
        {mediasMaroc.map((media) => (
          <div className="card" key={media.nom}>
            <h3>{media.nom}</h3>

            {media.liens.map((lien) => (
              <a href={lien.url} target="_blank" key={lien.titre}>
                {lien.titre}
              </a>
            ))}
          </div>
        ))}
      </div>

      <h2>🌍 International</h2>

      <div className="grid">
        {mediasInternational.map((media) => (
          <div className="card" key={media.nom}>
            <h3>{media.nom}</h3>

            {media.liens.map((lien) => (
              <a href={lien.url} target="_blank" key={lien.titre}>
                {lien.titre}
              </a>
            ))}
          </div>
        ))}
      </div>
    </main>
  );
}