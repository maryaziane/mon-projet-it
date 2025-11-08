import React from 'react';

function Inventaire() {
  const materiels = [
    { id: 1, nom: "Ordinateur HP", etat: "Fonctionnel" },
    { id: 2, nom: "Imprimante Epson", etat: "En panne" },
    { id: 3, nom: "Switch réseau", etat: "Fonctionnel" }
  ];

  return (
    <div>
      <h2>Inventaire du matériel</h2>
      <ul>
        {materiels.map((item) => (
          <li key={item.id}>
            {item.nom} - <strong>{item.etat}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Inventaire;
