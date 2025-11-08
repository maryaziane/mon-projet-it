import React from 'react';
import { AlertCircle, CheckCircle, Clock, Settings, TrendingUp, Users, AlertTriangle } from 'lucide-react';

const Dashboard = () => {
  // Données simulées
  const stats = {
    totalInterventions: 24,
    enCours: 8,
    resolues: 15,
    enAttente: 3,
    materielTotal: 156,
    materielEnPanne: 5,
    techniciensActifs: 8,
    tempsReponse: '2.5h'
  };

  const recentInterventions = [
    {
      id: 1,
      titre: 'Problème imprimante Bureau 201',
      demandeur: 'Marie Dubois',
      priorite: 'haute',
      statut: 'en_cours',
      technicien: 'Ahmed El Fakir',
      temps: '30 min'
    },
    {
      id: 2,
      titre: 'Connexion réseau lente',
      demandeur: 'Jean Martin',
      priorite: 'moyenne',
      statut: 'en_attente',
      technicien: null,
      temps: '1h 15min'
    },
    {
      id: 3,
      titre: 'Écran ne s\'allume plus',
      demandeur: 'Sophie Laurent',
      priorite: 'haute',
      statut: 'resolu',
      technicien: 'Fatima Zahra',
      temps: '45 min'
    }
  ];

  const equipementsCritiques = [
    {
      id: 1,
      nom: 'Serveur Principal',
      statut: 'alerte',
      dernierCheck: '2h',
      details: 'Utilisation CPU: 85%'
    },
    {
      id: 2,
      nom: 'Switch Réseau Étage 2',
      statut: 'ok',
      dernierCheck: '15min',
      details: 'Fonctionnement normal'
    },
    {
      id: 3,
      nom: 'Imprimante RH',
      statut: 'panne',
      dernierCheck: '3h',
      details: 'Bourrage papier'
    }
  ];

  const getStatusColor = (statut) => {
    switch (statut) {
      case 'en_attente': return 'bg-yellow-100 text-yellow-800';
      case 'en_cours': return 'bg-blue-100 text-blue-800';
      case 'resolu': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priorite) => {
    switch (priorite) {
      case 'faible': return 'bg-green-100 text-green-800';
      case 'moyenne': return 'bg-yellow-100 text-yellow-800';
      case 'haute': return 'bg-orange-100 text-orange-800';
      case 'critique': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEquipmentStatusColor = (statut) => {
    switch (statut) {
      case 'ok': return 'bg-green-100 text-green-800';
      case 'alerte': return 'bg-yellow-100 text-yellow-800';
      case 'panne': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

 return (
  <div className="p-6 space-y-6">
    {/* Welcome Section */}
    <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-2">Bienvenue dans votre tableau de bord</h2>
      <p className="text-sm">Visualisez rapidement les statistiques, les alertes, et les interventions en cours.</p>
    </div>

    {/* Statistiques */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="bg-white p-4 rounded-lg shadow">
        <Users className="text-blue-500 mb-2" />
        <p className="text-gray-500 text-sm">Techniciens actifs</p>
        <p className="text-xl font-bold">{stats.techniciensActifs}</p>
      </div>
      <div className="bg-white p-4 rounded-lg shadow">
        <AlertCircle className="text-red-500 mb-2" />
        <p className="text-gray-500 text-sm">Matériel en panne</p>
        <p className="text-xl font-bold">{stats.materielEnPanne}</p>
      </div>
      <div className="bg-white p-4 rounded-lg shadow">
        <TrendingUp className="text-green-500 mb-2" />
        <p className="text-gray-500 text-sm">Interventions totales</p>
        <p className="text-xl font-bold">{stats.totalInterventions}</p>
      </div>
      <div className="bg-white p-4 rounded-lg shadow">
        <Clock className="text-yellow-500 mb-2" />
        <p className="text-gray-500 text-sm">Temps moyen de réponse</p>
        <p className="text-xl font-bold">{stats.tempsReponse}</p>
      </div>
    </div>

    {/* Interventions récentes */}
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">Interventions récentes</h3>
      <ul className="space-y-3">
        {recentInterventions.map((intervention) => (
          <li key={intervention.id} className="border p-3 rounded-lg">
            <div className="flex justify-between">
              <div>
                <h4 className="font-semibold">{intervention.titre}</h4>
                <p className="text-sm text-gray-500">Demandeur : {intervention.demandeur}</p>
                <p className="text-sm text-gray-500">Temps estimé : {intervention.temps}</p>
              </div>
              <div className="flex flex-col items-end">
                <span className={`px-2 py-1 rounded text-xs ${getStatusColor(intervention.statut)}`}>
                  {intervention.statut}
                </span>
                <span className={`px-2 py-1 mt-1 rounded text-xs ${getPriorityColor(intervention.priorite)}`}>
                  {intervention.priorite}
                </span>
              </div>
            </div>
            {intervention.technicien && (
              <p className="text-sm text-gray-600 mt-2">Technicien : {intervention.technicien}</p>
            )}
          </li>
        ))}
      </ul>
    </div>

    {/* Équipements critiques */}
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">Équipements critiques</h3>
      <ul className="space-y-3">
        {equipementsCritiques.map((equipement) => (
          <li key={equipement.id} className="border p-3 rounded-lg">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-semibold">{equipement.nom}</h4>
                <p className="text-sm text-gray-500">Dernier check : {equipement.dernierCheck}</p>
                <p className="text-sm text-gray-600">{equipement.details}</p>
              </div>
              <span className={`px-2 py-1 rounded text-xs ${getEquipmentStatusColor(equipement.statut)}`}>
                {equipement.statut}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </div>
);
 }
 // ...existing code...
export default Dashboard;
