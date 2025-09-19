import React from 'react';
import { Crown, MessageSquare, Type, Clock, Calendar } from 'lucide-react';

const ParticipantRanking = ({ stats }) => {
  const { participants } = stats;

  const getRankIcon = (index) => {
    if (index === 0) return <Crown className="text-yellow-500" size={20} />;
    if (index === 1) return <div className="w-5 h-5 bg-gray-400 rounded-full flex items-center justify-center text-white text-xs font-bold">2</div>;
    if (index === 2) return <div className="w-5 h-5 bg-amber-600 rounded-full flex items-center justify-center text-white text-xs font-bold">3</div>;
    return <div className="w-5 h-5 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 text-xs font-bold">{index + 1}</div>;
  };

  const getRankColor = (index) => {
    if (index === 0) return 'border-yellow-200 bg-yellow-50';
    if (index === 1) return 'border-gray-200 bg-gray-50';
    if (index === 2) return 'border-amber-200 bg-amber-50';
    return 'border-gray-100 bg-white';
  };

  const getDayName = (dayIndex) => {
    const days = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
    return days[dayIndex];
  };

  const formatTime = (hour) => {
    return `${hour.toString().padStart(2, '0')}h00`;
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Classement des participants
        </h2>
        <p className="text-gray-600">
          Qui écrit le plus dans cette conversation ?
        </p>
      </div>

      <div className="space-y-4">
        {participants.map((participant, index) => (
          <div 
            key={participant.name}
            className={`
              relative border-2 rounded-xl p-6 transition-all duration-200 hover:shadow-lg
              ${getRankColor(index)}
            `}
          >
            <div className="flex items-start gap-4">
              {/* Rang */}
              <div className="flex-shrink-0 mt-1">
                {getRankIcon(index)}
              </div>

              {/* Informations principales */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-800 truncate">
                    {participant.name}
                  </h3>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-whatsapp-green">
                      {participant.percentage}%
                    </p>
                    <p className="text-sm text-gray-600">de la conversation</p>
                  </div>
                </div>

                {/* Statistiques détaillées */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <MessageSquare size={16} className="text-whatsapp-green" />
                      <span className="text-sm font-medium text-gray-600">Messages</span>
                    </div>
                    <p className="text-lg font-bold">{participant.messageCount.toLocaleString()}</p>
                  </div>

                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Type size={16} className="text-whatsapp-green" />
                      <span className="text-sm font-medium text-gray-600">Mots</span>
                    </div>
                    <p className="text-lg font-bold">{participant.wordCount.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">
                      ~{participant.averageWordsPerMessage} par message
                    </p>
                  </div>

                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock size={16} className="text-whatsapp-green" />
                      <span className="text-sm font-medium text-gray-600">Heure favorite</span>
                    </div>
                    <p className="text-lg font-bold">{formatTime(participant.mostActiveHour)}</p>
                  </div>

                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar size={16} className="text-whatsapp-green" />
                      <span className="text-sm font-medium text-gray-600">Jour favori</span>
                    </div>
                    <p className="text-lg font-bold">{getDayName(participant.mostActiveDay)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Barre de progression */}
            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-whatsapp-green h-2 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${participant.percentage}%` }}
                />
              </div>
            </div>

            {/* Badge du gagnant */}
            {index === 0 && (
              <div className="absolute -top-2 -right-2">
                <div className="bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                  🏆 Champion
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Résumé */}
      {participants.length > 1 && (
        <div className="whatsapp-card mt-8">
          <h3 className="text-lg font-bold mb-4">📊 Résumé</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">Répartition des messages</h4>
              <div className="space-y-2">
                {participants.map((participant, index) => (
                  <div key={participant.name} className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-whatsapp-green" 
                         style={{ opacity: 1 - (index * 0.2) }} />
                    <span className="text-sm text-gray-600 flex-1">{participant.name}</span>
                    <span className="font-medium">{participant.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Observations</h4>
              <div className="text-sm text-gray-600 space-y-1">
                {participants[0] && (
                  <p>• {participants[0].name} domine la conversation avec {participants[0].percentage}% des messages</p>
                )}
                {participants.length === 2 && (
                  <p>• Conversation à deux participants</p>
                )}
                {participants.length > 2 && (
                  <p>• Conversation de groupe avec {participants.length} participants</p>
                )}
                <p>• Total de {participants.reduce((sum, p) => sum + p.messageCount, 0).toLocaleString()} messages analysés</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ParticipantRanking;

