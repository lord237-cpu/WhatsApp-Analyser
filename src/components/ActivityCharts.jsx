import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import { Calendar, Clock, TrendingUp } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const ActivityCharts = ({ stats }) => {
  const { hourly, daily, monthly } = stats;

  // Configuration des couleurs WhatsApp
  const whatsappColors = {
    primary: '#25D366',
    secondary: '#128C7E',
    light: '#DCF8C6',
    gradient: ['#25D366', '#128C7E', '#075E54', '#25D366', '#128C7E']
  };

  // Options communes pour les graphiques
  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(37, 211, 102, 0.9)',
        titleColor: 'white',
        bodyColor: 'white',
        borderColor: '#25D366',
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
        ticks: {
          color: '#666',
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#666',
        },
      },
    },
  };

  // Données pour le graphique des heures
  const hourlyData = {
    labels: hourly.map(h => h.label),
    datasets: [
      {
        label: 'Messages',
        data: hourly.map(h => h.messages),
        backgroundColor: hourly.map((h, index) => {
          const opacity = 0.3 + (h.messages / Math.max(...hourly.map(hh => hh.messages))) * 0.7;
          return `rgba(37, 211, 102, ${opacity})`;
        }),
        borderColor: whatsappColors.primary,
        borderWidth: 2,
        borderRadius: 4,
      },
    ],
  };

  // Données pour le graphique des jours de la semaine
  const dailyData = {
    labels: daily.map(d => d.label),
    datasets: [
      {
        label: 'Messages',
        data: daily.map(d => d.messages),
        backgroundColor: daily.map((d, index) => {
          const colors = ['#25D366', '#128C7E', '#075E54', '#25D366', '#128C7E', '#075E54', '#25D366'];
          return colors[index % colors.length];
        }),
        borderColor: 'transparent',
        borderRadius: 6,
      },
    ],
  };

  // Données pour le graphique mensuel (ligne)
  const monthlyData = monthly.length > 0 ? {
    labels: monthly.map(m => m.label),
    datasets: [
      {
        label: 'Messages par mois',
        data: monthly.map(m => m.messages),
        borderColor: whatsappColors.primary,
        backgroundColor: 'rgba(37, 211, 102, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: whatsappColors.primary,
        pointBorderColor: 'white',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
    ],
  } : null;

  // Données pour le graphique en donut des jours de la semaine
  const dailyDonutData = {
    labels: daily.map(d => d.label),
    datasets: [
      {
        data: daily.map(d => d.messages),
        backgroundColor: [
          '#25D366',
          '#128C7E',
          '#075E54',
          '#25D366',
          '#128C7E',
          '#075E54',
          '#25D366',
        ],
        borderWidth: 0,
        hoverBorderWidth: 3,
        hoverBorderColor: 'white',
      },
    ],
  };

  const donutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
          color: '#666',
        },
      },
      tooltip: {
        backgroundColor: 'rgba(37, 211, 102, 0.9)',
        titleColor: 'white',
        bodyColor: 'white',
        callbacks: {
          label: function(context) {
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = Math.round((context.parsed / total) * 100);
            return `${context.label}: ${context.parsed} messages (${percentage}%)`;
          }
        }
      },
    },
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Analyse de l'activité
        </h2>
        <p className="text-gray-600">
          Quand êtes-vous le plus actif ?
        </p>
      </div>

      {/* Activité par heure */}
      <div className="whatsapp-card">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Clock className="text-whatsapp-green" size={24} />
          Activité par heure de la journée
        </h3>
        <div className="h-80">
          <Bar data={hourlyData} options={commonOptions} />
        </div>
        <div className="mt-4 text-sm text-gray-600">
          <p>
            Heure la plus active : <strong>{hourly.find(h => h.messages === Math.max(...hourly.map(hh => hh.messages)))?.label}</strong> avec{' '}
            <strong>{Math.max(...hourly.map(h => h.messages))} messages</strong>
          </p>
        </div>
      </div>

      {/* Activité par jour de la semaine */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="whatsapp-card">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Calendar className="text-whatsapp-green" size={24} />
            Par jour de la semaine
          </h3>
          <div className="h-80">
            <Bar data={dailyData} options={commonOptions} />
          </div>
        </div>

        <div className="whatsapp-card">
          <h3 className="text-xl font-bold mb-4">Répartition hebdomadaire</h3>
          <div className="h-80">
            <Doughnut data={dailyDonutData} options={donutOptions} />
          </div>
        </div>
      </div>

      {/* Évolution mensuelle */}
      {monthlyData && monthly.length > 1 && (
        <div className="whatsapp-card">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <TrendingUp className="text-whatsapp-green" size={24} />
            Évolution mensuelle
          </h3>
          <div className="h-80">
            <Line data={monthlyData} options={{
              ...commonOptions,
              plugins: {
                ...commonOptions.plugins,
                tooltip: {
                  ...commonOptions.plugins.tooltip,
                  callbacks: {
                    label: function(context) {
                      return `${context.parsed.y} messages en ${context.label}`;
                    }
                  }
                }
              }
            }} />
          </div>
          <div className="mt-4 grid md:grid-cols-3 gap-4 text-sm text-gray-600">
            <div>
              <p className="font-medium">Mois le plus actif</p>
              <p>{monthly.find(m => m.messages === Math.max(...monthly.map(mm => mm.messages)))?.label}</p>
              <p className="text-whatsapp-green font-bold">
                {Math.max(...monthly.map(m => m.messages))} messages
              </p>
            </div>
            <div>
              <p className="font-medium">Moyenne mensuelle</p>
              <p className="text-whatsapp-green font-bold">
                {Math.round(monthly.reduce((sum, m) => sum + m.messages, 0) / monthly.length)} messages
              </p>
            </div>
            <div>
              <p className="font-medium">Total analysé</p>
              <p className="text-whatsapp-green font-bold">
                {monthly.reduce((sum, m) => sum + m.messages, 0).toLocaleString()} messages
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Insights */}
      <div className="whatsapp-card">
        <h3 className="text-xl font-bold mb-4">🔍 Insights</h3>
        <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-700">
          <div>
            <h4 className="font-semibold mb-2">Habitudes temporelles</h4>
            <ul className="space-y-1">
              <li>• Pic d'activité à {hourly.find(h => h.messages === Math.max(...hourly.map(hh => hh.messages)))?.label}</li>
              <li>• Jour favori : {daily.find(d => d.messages === Math.max(...daily.map(dd => dd.messages)))?.label}</li>
              <li>• Période la moins active : {hourly.find(h => h.messages === Math.min(...hourly.map(hh => hh.messages)))?.label}</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Répartition</h4>
            <ul className="space-y-1">
              <li>• {Math.round((daily.slice(1, 6).reduce((sum, d) => sum + d.messages, 0) / daily.reduce((sum, d) => sum + d.messages, 0)) * 100)}% des messages en semaine</li>
              <li>• {Math.round(((daily[0].messages + daily[6].messages) / daily.reduce((sum, d) => sum + d.messages, 0)) * 100)}% le week-end</li>
              <li>• Activité nocturne (22h-6h) : {Math.round(((hourly.slice(22).concat(hourly.slice(0, 6))).reduce((sum, h) => sum + h.messages, 0) / hourly.reduce((sum, h) => sum + h.messages, 0)) * 100)}%</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityCharts;

