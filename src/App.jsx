import React, { useState } from 'react';
import { MessageSquare, Upload, BarChart3, Users, Clock, TrendingUp } from 'lucide-react';
import FileUploader from './components/FileUploader';
import Dashboard from './components/Dashboard';
import Header from './components/Header';
import { WhatsAppParser } from './utils/whatsappParser';
import { StatisticsEngine } from './utils/statisticsEngine';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';

const AppContent = () => {
  const [data, setData] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { theme } = useTheme();

  const handleFileUpload = async (file) => {
    setLoading(true);
    setError(null);
    
    try {
      const content = await file.text();
      const parser = new WhatsAppParser();
      
      // Valider le fichier
      const validation = parser.validateWhatsAppFile(content);
      if (!validation.valid) {
        throw new Error(validation.error);
      }

      // Parser les données
      const parsedData = parser.parseWhatsAppFile(content);
      
      if (parsedData.messages.length === 0) {
        throw new Error('Aucun message valide trouvé dans le fichier');
      }

      // Générer les statistiques
      const engine = new StatisticsEngine(parsedData);
      const statistics = engine.generateReport();

      setData(parsedData);
      setStats(statistics);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const resetData = () => {
    setData(null);
    setStats(null);
    setError(null);
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${theme.background} dark:from-gray-900 dark:to-gray-800 transition-colors duration-300`}>
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {!data ? (
          <div className="max-w-4xl mx-auto">
            {/* Hero Section */}
            <div className="text-center mb-12">
              <div className="flex justify-center mb-6">
                <div className="bg-whatsapp-green p-4 rounded-full">
                  <MessageSquare size={48} className="text-white" />
                </div>
              </div>
              <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-4">
                WhatsApp Analyser
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                Découvrez vos statistiques de conversation comme un Spotify Wrapped pour WhatsApp
              </p>
              
              {/* Features */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <div className="whatsapp-card text-center">
                  <BarChart3 className="mx-auto mb-3 text-whatsapp-green" size={32} />
                  <h3 className="font-semibold mb-2">Statistiques détaillées</h3>
                  <p className="text-sm text-gray-600">Messages, mots, caractères et plus</p>
                </div>
                
                <div className="whatsapp-card text-center">
                  <Users className="mx-auto mb-3 text-whatsapp-green" size={32} />
                  <h3 className="font-semibold mb-2">Classements</h3>
                  <p className="text-sm text-gray-600">Vos contacts les plus actifs</p>
                </div>
                
                <div className="whatsapp-card text-center">
                  <Clock className="mx-auto mb-3 text-whatsapp-green" size={32} />
                  <h3 className="font-semibold mb-2">Analyse temporelle</h3>
                  <p className="text-sm text-gray-600">Heures et jours les plus actifs</p>
                </div>
                
                <div className="whatsapp-card text-center">
                  <TrendingUp className="mx-auto mb-3 text-whatsapp-green" size={32} />
                  <h3 className="font-semibold mb-2">Visualisations</h3>
                  <p className="text-sm text-gray-600">Graphiques et nuages de mots</p>
                </div>
              </div>
            </div>

            {/* Instructions */}
            <div className="whatsapp-card mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Upload size={24} className="text-whatsapp-green" />
                Comment exporter vos conversations WhatsApp ?
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-whatsapp-green text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">1</div>
                  <div>
                    <p className="font-medium">Ouvrez WhatsApp sur votre téléphone</p>
                    <p className="text-gray-600 text-sm">Allez dans la conversation que vous voulez analyser</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-whatsapp-green text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">2</div>
                  <div>
                    <p className="font-medium">Appuyez sur le nom du contact ou du groupe</p>
                    <p className="text-gray-600 text-sm">Puis sélectionnez "Plus" ou les trois points</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-whatsapp-green text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">3</div>
                  <div>
                    <p className="font-medium">Choisissez "Exporter la discussion"</p>
                    <p className="text-gray-600 text-sm">Sélectionnez "Sans les médias" pour un fichier plus léger</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-whatsapp-green text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">4</div>
                  <div>
                    <p className="font-medium">Envoyez-vous le fichier par email</p>
                    <p className="text-gray-600 text-sm">Ou sauvegardez-le sur votre ordinateur</p>
                  </div>
                </div>
              </div>
            </div>

            {/* File Upload */}
            <FileUploader 
              onFileUpload={handleFileUpload} 
              loading={loading} 
              error={error}
            />
            
            {/* Privacy Notice */}
            <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-2">🔒 Confidentialité garantie</h3>
              <p className="text-green-700 text-sm">
                Vos données restent 100% privées. L'analyse se fait entièrement dans votre navigateur, 
                aucun fichier n'est envoyé sur internet. Vous gardez le contrôle total de vos conversations.
              </p>
            </div>
          </div>
        ) : (
          <Dashboard 
            data={data} 
            stats={stats} 
            onReset={resetData}
          />
        )}
      </main>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;

