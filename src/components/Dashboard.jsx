import React, { useState } from 'react';
import { ArrowLeft, Download, Share2, Users, MessageSquare, Clock, Calendar } from 'lucide-react';
import StatsOverview from './StatsOverview';
import ParticipantRanking from './ParticipantRanking';
import ActivityCharts from './ActivityCharts';
import WordCloud from './WordCloud';
import TimeAnalysis from './TimeAnalysis';

const Dashboard = ({ data, stats, onReset }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Vue d\'ensemble', icon: MessageSquare },
    { id: 'participants', label: 'Participants', icon: Users },
    { id: 'activity', label: 'Activité', icon: Calendar },
    { id: 'time', label: 'Temps', icon: Clock },
    { id: 'words', label: 'Mots-clés', icon: Share2 }
  ];

  const handleExport = () => {
    const reportData = {
      metadata: {
        generatedAt: new Date().toISOString(),
        conversationInfo: {
          participants: data.participants,
          totalMessages: data.totalMessages,
          dateRange: data.dateRange
        }
      },
      statistics: stats
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { 
      type: 'application/json' 
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `whatsapp-stats-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <button
            onClick={onReset}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors mb-2"
          >
            <ArrowLeft size={20} />
            <span>Analyser une autre conversation</span>
          </button>
          <h1 className="text-3xl font-bold text-gray-800">
            Statistiques de votre conversation
          </h1>
          <p className="text-gray-600 mt-1">
            {data.participants.length} participant{data.participants.length > 1 ? 's' : ''} • {' '}
            {stats.basic.totalMessages.toLocaleString()} messages • {' '}
            {stats.metadata.dateRange && (
              <>Du {stats.metadata.dateRange.formattedStart} au {stats.metadata.dateRange.formattedEnd}</>
            )}
          </p>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={handleExport}
            className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors"
          >
            <Download size={18} />
            <span className="hidden sm:inline">Exporter</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-200">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center gap-2 px-4 py-3 font-medium transition-colors border-b-2
                ${activeTab === tab.id
                  ? 'border-whatsapp-green text-whatsapp-green bg-whatsapp-light/20'
                  : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300'
                }
              `}
            >
              <Icon size={18} />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="space-y-8">
        {activeTab === 'overview' && (
          <StatsOverview stats={stats} data={data} />
        )}
        
        {activeTab === 'participants' && (
          <ParticipantRanking stats={stats} />
        )}
        
        {activeTab === 'activity' && (
          <ActivityCharts stats={stats} />
        )}
        
        {activeTab === 'time' && (
          <TimeAnalysis stats={stats} />
        )}
        
        {activeTab === 'words' && (
          <WordCloud stats={stats} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;

