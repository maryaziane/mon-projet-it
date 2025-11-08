import React, { useState, useEffect } from 'react';
import { User, Plus, Edit, Trash2, Phone, Mail, MapPin, Award } from 'lucide-react';

const Techniciens = () => {
  const [techniciens, setTechniciens] = useState([
    {
      id: 1,
      nom: 'Ahmed El Fakir',
      email: 'ahmed.fakir@company.com',
      phone: '+212 6 12 34 56 78',
      specialite: 'Réseaux',
      niveau: 2,
      statut: 'actif',
      localisation: 'Casablanca',
      interventions_actives: 3,
      interventions_terminees: 25,
      date_embauche: '2023-01-15'
    },
    {
      id: 2,
      nom: 'Yassine Amrani',
      email: 'yassine.amrani@company.com',
      phone: '+212 6 87 65 43 21',
      specialite: 'Support technique',
      niveau: 1,
      statut: 'actif',
      localisation: 'Rabat',
      interventions_actives: 2,
      interventions_terminees: 18,
      date_embauche: '2023-03-10'
    },
    {
      id: 3,
      nom: 'Fatima Zahra',
      email: 'fatima.zahra@company.com',
      phone: '+212 6 11 22 33 44',
      specialite: 'Maintenance',
      niveau: 3,
      statut: 'actif',
      localisation: 'Casablanca',
      interventions_actives: 1,
      interventions_terminees: 42,
      date_embauche: '2022-06-01'
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [selectedTechnicien, setSelectedTechnicien] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState('all');

  const filteredTechniciens = techniciens.filter(tech => {
    const matchesSearch = tech.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tech.specialite.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = filterLevel === 'all' || tech.niveau.toString() === filterLevel;
    return matchesSearch && matchesLevel;
  });

  const getNiveauColor = (niveau) => {
    switch (niveau) {
      case 1: return 'bg-green-100 text-green-800';
      case 2: return 'bg-blue-100 text-blue-800';
      case 3: return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getNiveauLabel = (niveau) => {
    switch (niveau) {
      case 1: return 'Niveau 1 - Support basique';
      case 2: return 'Niveau 2 - Support avancé';
      case 3: return 'Niveau 3 - Expert';
      default: return 'Non défini';
    }
  };

  const handleEdit = (technicien) => {
    setSelectedTechnicien(technicien);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce technicien ?')) {
      setTechniciens(techniciens.filter(tech => tech.id !== id));
    }
  };

  const handleSave = (formData) => {
    if (selectedTechnicien) {
      // Modification
      setTechniciens(techniciens.map(tech => 
        tech.id === selectedTechnicien.id ? { ...tech, ...formData } : tech
      ));
    } else {
      // Ajout
      const newTechnicien = {
        id: Math.max(...techniciens.map(t => t.id)) + 1,
        ...formData,
        interventions_actives: 0,
        interventions_terminees: 0,
        date_embauche: new Date().toISOString().split('T')[0]
      };
      setTechniciens([...techniciens, newTechnicien]);
    }
    setShowModal(false);
    setSelectedTechnicien(null);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestion des Techniciens</h2>
          <p className="text-gray-600">Gérez votre équipe technique et leurs compétences</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Ajouter technicien
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Techniciens</p>
              <p className="text-2xl font-bold text-gray-900">{techniciens.length}</p>
            </div>
            <User className="w-8 h-8 text-blue-500" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Niveau 1</p>
              <p className="text-2xl font-bold text-green-600">
                {techniciens.filter(t => t.niveau === 1).length}
              </p>
            </div>
            <Award className="w-8 h-8 text-green-500" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Niveau 2</p>
              <p className="text-2xl font-bold text-blue-600">
                {techniciens.filter(t => t.niveau === 2).length}
              </p>
            </div>
            <Award className="w-8 h-8 text-blue-500" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Niveau 3</p>
              <p className="text-2xl font-bold text-purple-600">
                {techniciens.filter(t => t.niveau === 3).length}
              </p>
            </div>
            <Award className="w-8 h-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Rechercher un technicien..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={filterLevel}
            onChange={(e) => setFilterLevel(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Tous les niveaux</option>
            <option value="1">Niveau 1</option>
            <option value="2">Niveau 2</option>
            <option value="3">Niveau 3</option>
          </select>
        </div>
      </div>

      {/* Techniciens Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTechniciens.map(technicien => (
          <div key={technicien.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{technicien.nom}</h3>
                  <p className="text-sm text-gray-600">{technicien.specialite}</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getNiveauColor(technicien.niveau)}`}>
                Niveau {technicien.niveau}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="w-4 h-4" />
                <span>{technicien.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="w-4 h-4" />
                <span>{technicien.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{technicien.localisation}</span>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Interventions actives:</span>
                <span className="font-medium text-blue-600">{technicien.interventions_actives}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Interventions terminées:</span>
                <span className="font-medium text-green-600">{technicien.interventions_terminees}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(technicien)}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded text-sm transition-colors"
              >
                <Edit className="w-4 h-4 inline mr-1" />
                Modifier
              </button>
              <button
                onClick={() => handleDelete(technicien.id)}
                className="px-3 py-2 border border-red-300 text-red-600 rounded hover:bg-red-50 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for Add/Edit */}
      {showModal && (
        <TechnicienModal
          technicien={selectedTechnicien}
          onSave={handleSave}
          onClose={() => {
            setShowModal(false);
            setSelectedTechnicien(null);
          }}
        />
      )}
    </div>
  );
};

// Modal Component
const TechnicienModal = ({ technicien, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    phone: '',
    specialite: '',
    niveau: 1,
    statut: 'actif',
    localisation: ''
  });

  useEffect(() => {
    if (technicien) {
      setFormData({
        nom: technicien.nom || '',
        email: technicien.email || '',
        phone: technicien.phone || '',
        specialite: technicien.specialite || '',
        niveau: technicien.niveau || 1,
        statut: technicien.statut || 'actif',
        localisation: technicien.localisation || ''
      });
    }
  }, [technicien]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <h3 className="text-lg font-semibold mb-4">
          {technicien ? 'Modifier le technicien' : 'Ajouter un technicien'}
        </h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
            <input
              type="text"
              value={formData.nom}
              onChange={(e) => setFormData({...formData, nom: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Spécialité</label>
            <select
              value={formData.specialite}
              onChange={(e) => setFormData({...formData, specialite: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Sélectionner une spécialité</option>
              <option value="Support technique">Support technique</option>
              <option value="Réseaux">Réseaux</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Cybersécurité">Cybersécurité</option>
              <option value="Serveurs">Serveurs</option>
              <option value="Développement">Développement</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Niveau</label>
            <select
              value={formData.niveau}
              onChange={(e) => setFormData({...formData, niveau: parseInt(e.target.value)})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value={1}>Niveau 1 - Support basique</option>
              <option value={2}>Niveau 2 - Support avancé</option>
              <option value={3}>Niveau 3 - Expert</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Localisation</label>
            <input
              type="text"
              value={formData.localisation}
              onChange={(e) => setFormData({...formData, localisation: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ville ou bureau"
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              {technicien ? 'Modifier' : 'Ajouter'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Techniciens;