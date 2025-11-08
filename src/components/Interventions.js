import React from 'react';

function Interventions() {
  const interventions = [
    { id: 1, titre: "Problème imprimante", statut: "En cours" },
    { id: 2, titre: "Panne réseau", statut: "Résolu" },
    { id: 3, titre: "Ordinateur lent", statut: "En attente" }
  ];

  return (
    <div>
      <h2>Liste des interventions</h2>
      <ul>
        {interventions.map((intervention) => (
          <li key={intervention.id}>
            {intervention.titre} - <strong>{intervention.statut}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Interventions;
