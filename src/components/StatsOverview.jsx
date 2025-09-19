import React from 'react';
import { MessageSquare, Type, Users, Calendar, Clock, Zap, Trophy, TrendingUp } from 'lucide-react';

const StatsOverview = ({ stats, data }) => {
  const { basic, participants, responses, topActiveDays } = stats;

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toLocaleString();
  };

  const formatDuration = (minutes) => {
    if (minutes < 60) return `${minutes}min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours < 24) return `${hours}h${mins > 0 ? mins : ''}`;
    const days = Math.floor(hours / 24);
    const remainingHours = hours % 24;
    return `${days}j${remainingHours > 0 ? ` ${remainingHours}h` : ''}`;
  };

  const topParticipant = participants[0];
  const mostActiveDay = topActiveDays[0];

  return (
    <div className="space-y-8">
      {/* Statistiques principales */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="stats-card">
          <div className="flex items-center justify-between mb-2">
            <MessageSquare size={24} />
            <span className="text-2xl font-bold">{formatNumber(basic.totalMessages)}</span>
          </div>
          <p className="text-sm opacity-90">Messages totaux</p>
        </div>

        <div className="stats-card">
          <div className="flex items-center justify-between mb-2">
            <Type size={24} />
            <span className="text-2xl font-bold">{formatNumber(basic.totalWords)}</span>
          </div>
          <p className="text-sm opacity-90">Mots écrits</p>
        </div>

        <div className="stats-card">
          <div className="flex items-center justify-between mb-2">
            <Users size={24} />
            <span className="text-2xl font-bold">{basic.participants}</span>
          </div>
          <p className="text-sm opacity-90">Participants</p>
        </div>

        <div className="stats-card">
          <div className="flex items-center justify-between mb-2">
            <Calendar size={24} />
            <span className="text-2xl font-bold">
              {basic.conversationDuration ? basic.conversationDuration.days : 0}
            </span>
          </div>
          <p className="text-sm opacity-90">Jours de conversation</p>
        </div>
      </div>

      {/* Statistiques détaillées */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="whatsapp-card">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <TrendingUp className="text-whatsapp-green" size={24} />
            Moyennes
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Mots par message</span>
              <span className="font-semibold">{basic.averageWordsPerMessage}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Caractères par message</span>
              <span className="font-semibold">{basic.averageCharactersPerMessage}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Messages par jour</span>
              <span className="font-semibold">
                {basic.conversationDuration ? 
                  Math.round(basic.totalMessages / basic.conversationDuration.days) : 0
                }
              </span>
            </div>
            {responses && (
              <>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Temps de réponse moyen</span>
                  <span className="font-semibold">{formatDuration(responses.averageResponseTime)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Réponse la plus rapide</span>
                  <span className="font-semibold">
                    {responses.fastestResponse < 60 ? 
                      `${responses.fastestResponse}s` : 
                      `${Math.round(responses.fastestResponse / 60)}min`
                    }
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="whatsapp-card">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Trophy className="text-whatsapp-green" size={24} />
            Records
          </h3>
          <div className="space-y-4">
            {topParticipant && (
              <>
                <div>
                  <p className="text-gray-600 text-sm">Participant le plus actif</p>
                  <p className="font-semibold text-lg">{topParticipant.name}</p>
                  <p className="text-sm text-whatsapp-green">
                    {topParticipant.messageCount.toLocaleString()} messages ({topParticipant.percentage}%)
                  </p>
                </div>
                <div className="border-t pt-4">
                  <p className="text-gray-600 text-sm">Heure la plus active</p>
                  <p className="font-semibold text-lg">
                    {topParticipant.mostActiveHour.toString().padStart(2, '0')}h00
                  </p>
                </div>
              </>
            )}
            {mostActiveDay && (
              <div className="border-t pt-4">
                <p className="text-gray-600 text-sm">Jour le plus actif</p>
                <p className="font-semibold text-lg">{mostActiveDay.formattedDate}</p>
                <p className="text-sm text-whatsapp-green">
                  {mostActiveDay.messages.toLocaleString()} messages
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Période de conversation */}
      {basic.conversationDuration && (
        <div className="whatsapp-card">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Clock className="text-whatsapp-green" size={24} />
            Période de conversation
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Début</p>
              <p className="font-semibold text-lg">{basic.conversationDuration.formattedStart}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-600 text-sm">Fin</p>
              <p className="font-semibold text-lg">{basic.conversationDuration.formattedEnd}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-600 text-sm">Durée totale</p>
              <div className="space-y-1">
                {basic.conversationDuration.years > 0 && (
                  <p className="font-semibold text-lg">
                    {basic.conversationDuration.years} an{basic.conversationDuration.years > 1 ? 's' : ''}
                  </p>
                )}
                {basic.conversationDuration.months > 0 && (
                  <p className="font-semibold text-lg">
                    {basic.conversationDuration.months} mois
                  </p>
                )}
                <p className="font-semibold text-lg">
                  {basic.conversationDuration.days} jour{basic.conversationDuration.days > 1 ? 's' : ''}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StatsOverview;

