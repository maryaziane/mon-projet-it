import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, PlusCircle } from 'lucide-react';

const Signalements = () => {
  const [signalements, setSignalements] = useState([
    {
      id: 1,
      titre: 'Panne ordinateur Salle 104',
      description: "L'écran reste noir après allumage",
      statut: 'en_attente'
    },
    {
      id: 2,
      titre: 'Connexion Wifi instable',
      description: 'La connexion coupe souvent au 2e étage',
      statut: 'resolu'
    }
  ]);

  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    priorite: 'moyenne',
    statut: 'en_attente'
  });

  const getStatutStyle = (statut) => {
    switch (statut) {
      case 'en_attente':
        return 'bg-yellow-100 text-yellow-800';
      case 'resolu':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newSignalement = {
      id: signalements.length + 1,
      ...formData
    };
    setSignalements([...signalements, newSignalement]);
    setFormData({
      titre: '',
      description: '',
      priorite: 'moyenne',
      statut: 'en_attente'
    });
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-blue-700 flex items-center gap-2">
        <AlertTriangle className="w-6 h-6 text-yellow-500" />
        Signalements IT
      </h2>

      {/* Formulaire */}
      <form
        onSubmit={handleSubmit}
        className="mb-8 p-6 bg-white rounded-xl shadow border border-gray-200 space-y-4"
      >
        <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
          <PlusCircle className="w-5 h-5 text-blue-500" />
          Ajouter un signalement
        </h3>

        <input
          type="text"
          placeholder="Titre"
          value={formData.titre}
          onChange={(e) => setFormData({ ...formData, titre: e.target.value })}
          className="block w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-200"
          required
        />
        <textarea
          placeholder="Description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="block w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-200"
          required
        />
        <select
          value={formData.priorite}
          onChange={(e) => setFormData({ ...formData, priorite: e.target.value })}
          className="block w-full p-3 border border-gray-300 rounded-lg"
        >
          <option value="faible">Faible</option>
          <option value="moyenne">Moyenne</option>
          <option value="haute">Haute</option>
          <option value="critique">Critique</option>
        </select>
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2"
        >
          <PlusCircle className="w-5 h-5" />
          Ajouter
        </button>
      </form>

      {/* Liste des signalements */}
      <ul className="space-y-4">
        {signalements.map(signalement => (
          <li
            key={signalement.id}
            className="bg-white p-5 rounded-xl shadow border border-gray-100"
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-lg font-semibold text-gray-800">
                {signalement.titre}
              </h3>
              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getStatutStyle(signalement.statut)}`}>
                {signalement.statut === 'resolu' ? '✅ Résolu' : '🕒 En attente'}
              </span>
            </div>
            <p className="text-gray-600">{signalement.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Signalements;
