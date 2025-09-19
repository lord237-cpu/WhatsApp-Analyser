import React from 'react';
import { Clock, Zap, Timer, Calendar } from 'lucide-react';

const TimeAnalysis = ({ stats }) => {
  const { responses, topActiveDays, basic } = stats;

  const formatDuration = (minutes) => {
    if (minutes < 1) return '< 1min';
    if (minutes < 60) return `${Math.round(minutes)}min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours < 24) return `${hours}h${mins > 0 ? ` ${Math.round(mins)}min` : ''}`;
    const days = Math.floor(hours / 24);
    const remainingHours = hours % 24;
    return `${days}j${remainingHours > 0 ? ` ${remainingHours}h` : ''}`;
  };

  const formatSeconds = (seconds) => {
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}min${secs > 0 ? ` ${secs}s` : ''}`;
  };

  const getResponseSpeedLabel = (minutes) => {
    if (minutes < 1) return { label: 'Instantané', color: 'text-green-600', bg: 'bg-green-100' };
    if (minutes < 5) return { label: 'Très rapide', color: 'text-green-600', bg: 'bg-green-100' };
    if (minutes < 30) return { label: 'Rapide', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (minutes < 120) return { label: 'Modéré', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { label: 'Lent', color: 'text-red-600', bg: 'bg-red-100' };
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Analyse temporelle
        </h2>
        <p className="text-gray-600">
          Temps de réponse et moments les plus actifs
        </p>
      </div>

      {/* Statistiques de réponse */}
      {responses && (
        <div className="whatsapp-card">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Zap className="text-whatsapp-green" size={24} />
            Temps de réponse
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="text-center">
              <div className="bg-whatsapp-light rounded-lg p-4 mb-2">
                <Timer size={32} className="mx-auto text-whatsapp-green mb-2" />
                <p className="text-2xl font-bold text-gray-800">
                  {formatDuration(responses.averageResponseTime)}
                </p>
              </div>
              <p className="text-sm font-medium text-gray-600">Temps moyen</p>
              <div className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${getResponseSpeedLabel(responses.averageResponseTime).bg} ${getResponseSpeedLabel(responses.averageResponseTime).color}`}>
                {getResponseSpeedLabel(responses.averageResponseTime).label}
              </div>
            </div>

            <div className="text-center">
              <div className="bg-blue-50 rounded-lg p-4 mb-2">
                <Clock size={32} className="mx-auto text-blue-600 mb-2" />
                <p className="text-2xl font-bold text-gray-800">
                  {formatDuration(responses.medianResponseTime)}
                </p>
              </div>
              <p className="text-sm font-medium text-gray-600">Temps médian</p>
            </div>

            <div className="text-center">
              <div className="bg-green-50 rounded-lg p-4 mb-2">
                <Zap size={32} className="mx-auto text-green-600 mb-2" />
                <p className="text-2xl font-bold text-gray-800">
                  {formatSeconds(responses.fastestResponse)}
                </p>
              </div>
              <p className="text-sm font-medium text-gray-600">Plus rapide</p>
            </div>

            <div className="text-center">
              <div className="bg-orange-50 rounded-lg p-4 mb-2">
                <Timer size={32} className="mx-auto text-orange-600 mb-2" />
                <p className="text-2xl font-bold text-gray-800">
                  {formatDuration(responses.slowestResponse)}
                </p>
              </div>
              <p className="text-sm font-medium text-gray-600">Plus lent</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold mb-2">📊 Analyse</h4>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
              <div>
                <p className="mb-2">
                  <strong>Réactivité :</strong> {getResponseSpeedLabel(responses.averageResponseTime).label.toLowerCase()}
                </p>
                <p className="mb-2">
                  <strong>Échanges analysés :</strong> {responses.totalResponses.toLocaleString()} réponses
                </p>
              </div>
              <div>
                <p className="mb-2">
                  <strong>Différence moyenne/médiane :</strong>{' '}
                  {Math.abs(responses.averageResponseTime - responses.medianResponseTime) < 5 ? 
                    'Temps de réponse régulier' : 
                    'Temps de réponse variable'
                  }
                </p>
                <p>
                  <strong>Record de rapidité :</strong> {responses.fastestResponse < 10 ? 'Très impressionnant !' : 'Bon temps de réaction'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Jours les plus actifs */}
      <div className="whatsapp-card">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Calendar className="text-whatsapp-green" size={24} />
          Jours les plus actifs
        </h3>
        
        <div className="space-y-3">
          {topActiveDays.slice(0, 10).map((day, index) => (
            <div key={day.formattedDate} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                  ${index < 3 ? 'bg-whatsapp-green text-white' : 'bg-gray-300 text-gray-600'}
                `}>
                  {index + 1}
                </div>
                <div>
                  <p className="font-medium text-gray-800">{day.formattedDate}</p>
                  <p className="text-sm text-gray-600">
                    {new Date(day.date).toLocaleDateString('fr-FR', { weekday: 'long' })}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-whatsapp-green">
                  {day.messages.toLocaleString()}
                </p>
                <p className="text-sm text-gray-600">messages</p>
              </div>
            </div>
          ))}
        </div>

        {topActiveDays.length > 10 && (
          <div className="mt-4 text-center text-sm text-gray-500">
            Et {topActiveDays.length - 10} autres jours...
          </div>
        )}
      </div>

      {/* Durée de conversation */}
      {basic.conversationDuration && (
        <div className="whatsapp-card">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Clock className="text-whatsapp-green" size={24} />
            Durée et fréquence
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gradient-to-r from-whatsapp-green to-whatsapp-dark text-white rounded-xl">
              <h4 className="text-lg font-semibold mb-2">Durée totale</h4>
              <p className="text-3xl font-bold mb-1">
                {basic.conversationDuration.days}
              </p>
              <p className="text-sm opacity-90">
                jour{basic.conversationDuration.days > 1 ? 's' : ''}
              </p>
              {basic.conversationDuration.years > 0 && (
                <p className="text-sm opacity-75 mt-2">
                  ({basic.conversationDuration.years} an{basic.conversationDuration.years > 1 ? 's' : ''})
                </p>
              )}
            </div>

            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <h4 className="text-lg font-semibold mb-2 text-blue-800">Messages par jour</h4>
              <p className="text-3xl font-bold mb-1 text-blue-600">
                {Math.round(basic.totalMessages / basic.conversationDuration.days)}
              </p>
              <p className="text-sm text-blue-600">en moyenne</p>
            </div>

            <div className="text-center p-6 bg-purple-50 rounded-xl">
              <h4 className="text-lg font-semibold mb-2 text-purple-800">Intensité</h4>
              <p className="text-3xl font-bold mb-1 text-purple-600">
                {Math.round(basic.totalMessages / basic.conversationDuration.days) > 50 ? '🔥' : 
                 Math.round(basic.totalMessages / basic.conversationDuration.days) > 20 ? '📈' : 
                 Math.round(basic.totalMessages / basic.conversationDuration.days) > 5 ? '📊' : '💤'}
              </p>
              <p className="text-sm text-purple-600">
                {Math.round(basic.totalMessages / basic.conversationDuration.days) > 50 ? 'Très intense' : 
                 Math.round(basic.totalMessages / basic.conversationDuration.days) > 20 ? 'Active' : 
                 Math.round(basic.totalMessages / basic.conversationDuration.days) > 5 ? 'Modérée' : 'Calme'}
              </p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-semibold mb-2">🎯 Faits marquants</h4>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
              <div>
                <p>• Conversation démarrée le <strong>{basic.conversationDuration.formattedStart}</strong></p>
                <p>• Dernier message le <strong>{basic.conversationDuration.formattedEnd}</strong></p>
              </div>
              <div>
                <p>• Jour le plus actif : <strong>{topActiveDays[0]?.messages} messages</strong></p>
                <p>• Moyenne quotidienne : <strong>{Math.round(basic.totalMessages / basic.conversationDuration.days)} messages</strong></p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimeAnalysis;

