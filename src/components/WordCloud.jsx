import React, { useState } from 'react';
import { Hash, Filter, Download, Eye } from 'lucide-react';

const WordCloud = ({ stats }) => {
  const { topWords } = stats;
  const [filter, setFilter] = useState('all');
  const [showCount, setShowCount] = useState(20);

  const getFilteredWords = () => {
    let filtered = [...topWords];
    
    if (filter === 'long') {
      filtered = filtered.filter(word => word.word.length > 5);
    } else if (filter === 'short') {
      filtered = filtered.filter(word => word.word.length <= 5);
    } else if (filter === 'frequent') {
      filtered = filtered.filter(word => word.count > 10);
    }
    
    return filtered.slice(0, showCount);
  };

  const filteredWords = getFilteredWords();
  const maxCount = Math.max(...filteredWords.map(w => w.count));

  const getWordSize = (count) => {
    const ratio = count / maxCount;
    const minSize = 12;
    const maxSize = 48;
    return Math.round(minSize + (maxSize - minSize) * ratio);
  };

  const getWordColor = (count, index) => {
    const ratio = count / maxCount;
    const colors = [
      '#25D366', '#128C7E', '#075E54', '#34D399', '#10B981',
      '#059669', '#047857', '#065F46', '#064E3B', '#022C22'
    ];
    
    if (ratio > 0.8) return colors[0];
    if (ratio > 0.6) return colors[1];
    if (ratio > 0.4) return colors[2];
    if (ratio > 0.2) return colors[3];
    return colors[4 + (index % 5)];
  };

  const exportWordList = () => {
    const wordList = filteredWords.map((word, index) => 
      `${index + 1}. ${word.word} (${word.count} fois)`
    ).join('\n');
    
    const blob = new Blob([wordList], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mots-cles-whatsapp-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Nuage de mots-clés
        </h2>
        <p className="text-gray-600">
          Les mots que vous utilisez le plus souvent
        </p>
      </div>

      {/* Contrôles */}
      <div className="whatsapp-card">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter size={18} className="text-gray-600" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-whatsapp-green focus:border-transparent"
              >
                <option value="all">Tous les mots</option>
                <option value="long">Mots longs (6+ lettres)</option>
                <option value="short">Mots courts (≤5 lettres)</option>
                <option value="frequent">Très fréquents (10+ fois)</option>
              </select>
            </div>
            
            <div className="flex items-center gap-2">
              <Eye size={18} className="text-gray-600" />
              <select
                value={showCount}
                onChange={(e) => setShowCount(Number(e.target.value))}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-whatsapp-green focus:border-transparent"
              >
                <option value={10}>10 mots</option>
                <option value={20}>20 mots</option>
                <option value={30}>30 mots</option>
                <option value={50}>50 mots</option>
              </select>
            </div>
          </div>

          <button
            onClick={exportWordList}
            className="flex items-center gap-2 bg-whatsapp-green hover:bg-whatsapp-dark text-white font-medium py-2 px-4 rounded-lg transition-colors"
          >
            <Download size={16} />
            Exporter
          </button>
        </div>

        {/* Nuage de mots */}
        <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-8 min-h-96 flex flex-wrap items-center justify-center gap-4 border-2 border-gray-100">
          {filteredWords.length > 0 ? (
            filteredWords.map((word, index) => (
              <div
                key={word.word}
                className="inline-block transition-all duration-200 hover:scale-110 cursor-pointer group"
                style={{
                  fontSize: `${getWordSize(word.count)}px`,
                  color: getWordColor(word.count, index),
                  fontWeight: word.count > maxCount * 0.7 ? 'bold' : 'normal',
                  margin: `${Math.random() * 10}px ${Math.random() * 15}px`,
                }}
                title={`"${word.word}" utilisé ${word.count} fois`}
              >
                {word.word}
                <span className="ml-1 text-xs opacity-60 group-hover:opacity-100">
                  {word.count}
                </span>
              </div>
            ))
          ) : (
            <div className="text-center text-gray-500">
              <p className="text-lg mb-2">Aucun mot trouvé avec ces filtres</p>
              <p className="text-sm">Essayez de modifier les critères de filtrage</p>
            </div>
          )}
        </div>

        {/* Légende */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-whatsapp-green"></div>
            <span>Très fréquent</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-whatsapp-dark"></div>
            <span>Fréquent</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-gray-400"></div>
            <span>Moins fréquent</span>
          </div>
        </div>
      </div>

      {/* Top 10 détaillé */}
      <div className="whatsapp-card">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Hash className="text-whatsapp-green" size={24} />
          Top 10 des mots les plus utilisés
        </h3>
        
        <div className="space-y-3">
          {filteredWords.slice(0, 10).map((word, index) => (
            <div key={word.word} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                  ${index < 3 ? 'bg-whatsapp-green text-white' : 'bg-gray-300 text-gray-600'}
                `}>
                  {index + 1}
                </div>
                <div>
                  <p className="font-medium text-gray-800 text-lg">{word.word}</p>
                  <p className="text-sm text-gray-600">{word.word.length} lettres</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-whatsapp-green">
                  {word.count}
                </p>
                <p className="text-sm text-gray-600">fois</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Statistiques des mots */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="whatsapp-card text-center">
          <h4 className="font-semibold mb-2">Mots uniques</h4>
          <p className="text-3xl font-bold text-whatsapp-green mb-1">
            {topWords.length}
          </p>
          <p className="text-sm text-gray-600">différents identifiés</p>
        </div>

        <div className="whatsapp-card text-center">
          <h4 className="font-semibold mb-2">Mot le plus utilisé</h4>
          <p className="text-xl font-bold text-whatsapp-green mb-1">
            "{topWords[0]?.word}"
          </p>
          <p className="text-sm text-gray-600">
            {topWords[0]?.count} occurrences
          </p>
        </div>

        <div className="whatsapp-card text-center">
          <h4 className="font-semibold mb-2">Longueur moyenne</h4>
          <p className="text-3xl font-bold text-whatsapp-green mb-1">
            {Math.round(
              topWords.reduce((sum, word) => sum + word.word.length, 0) / topWords.length
            )}
          </p>
          <p className="text-sm text-gray-600">lettres par mot</p>
        </div>
      </div>

      {/* Insights */}
      <div className="whatsapp-card">
        <h3 className="text-xl font-bold mb-4">💡 Analyse linguistique</h3>
        <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-700">
          <div>
            <h4 className="font-semibold mb-2">Vocabulaire</h4>
            <ul className="space-y-1">
              <li>• Richesse lexicale : {topWords.length > 500 ? 'Très riche' : topWords.length > 200 ? 'Riche' : 'Modéré'}</li>
              <li>• Mot favori : "{topWords[0]?.word}" ({topWords[0]?.count} fois)</li>
              <li>• Mots longs (8+ lettres) : {topWords.filter(w => w.word.length >= 8).length}</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Tendances</h4>
            <ul className="space-y-1">
              <li>• Top 10 représente {Math.round((topWords.slice(0, 10).reduce((sum, w) => sum + w.count, 0) / topWords.reduce((sum, w) => sum + w.count, 0)) * 100)}% du vocabulaire</li>
              <li>• Diversité : {topWords[0]?.count > 100 ? 'Quelques mots dominent' : 'Vocabulaire équilibré'}</li>
              <li>• Style : {topWords.filter(w => w.word.length <= 3).length > topWords.length * 0.3 ? 'Langage familier' : 'Langage soutenu'}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WordCloud;

