import { format, startOfDay, startOfWeek, startOfMonth, eachDayOfInterval, eachMonthOfInterval } from 'date-fns';
import { fr } from 'date-fns/locale';

/**
 * Moteur de calcul des statistiques pour les conversations WhatsApp
 */
export class StatisticsEngine {
  constructor(data) {
    this.data = data;
    this.messages = data.messages || [];
    this.participants = data.participants || [];
  }

  /**
   * Calcule les statistiques de base
   * @returns {Object}
   */
  getBasicStats() {
    const totalMessages = this.messages.length;
    const totalWords = this.messages.reduce((sum, msg) => sum + msg.wordCount, 0);
    const totalCharacters = this.messages.reduce((sum, msg) => sum + msg.characterCount, 0);
    
    return {
      totalMessages,
      totalWords,
      totalCharacters,
      averageWordsPerMessage: totalMessages > 0 ? Math.round(totalWords / totalMessages) : 0,
      averageCharactersPerMessage: totalMessages > 0 ? Math.round(totalCharacters / totalMessages) : 0,
      conversationDuration: this.getConversationDuration(),
      participants: this.participants.length
    };
  }

  /**
   * Calcule les statistiques par participant
   * @returns {Array}
   */
  getParticipantStats() {
    const stats = {};
    
    this.participants.forEach(participant => {
      stats[participant] = {
        name: participant,
        messageCount: 0,
        wordCount: 0,
        characterCount: 0,
        averageWordsPerMessage: 0,
        percentage: 0,
        mostActiveHour: 0,
        mostActiveDay: 0
      };
    });

    // Calculer les statistiques
    this.messages.forEach(message => {
      const participant = message.sender;
      if (stats[participant]) {
        stats[participant].messageCount++;
        stats[participant].wordCount += message.wordCount;
        stats[participant].characterCount += message.characterCount;
      }
    });

    // Calculer les moyennes et pourcentages
    const totalMessages = this.messages.length;
    Object.values(stats).forEach(stat => {
      stat.averageWordsPerMessage = stat.messageCount > 0 ? 
        Math.round(stat.wordCount / stat.messageCount) : 0;
      stat.percentage = totalMessages > 0 ? 
        Math.round((stat.messageCount / totalMessages) * 100) : 0;
      
      // Calculer l'heure la plus active
      stat.mostActiveHour = this.getMostActiveHour(stat.name);
      stat.mostActiveDay = this.getMostActiveDay(stat.name);
    });

    return Object.values(stats).sort((a, b) => b.messageCount - a.messageCount);
  }

  /**
   * Obtient l'heure la plus active pour un participant
   * @param {string} participant
   * @returns {number}
   */
  getMostActiveHour(participant) {
    const hourCounts = new Array(24).fill(0);
    
    this.messages
      .filter(msg => msg.sender === participant)
      .forEach(msg => {
        hourCounts[msg.hour]++;
      });

    return hourCounts.indexOf(Math.max(...hourCounts));
  }

  /**
   * Obtient le jour le plus actif pour un participant
   * @param {string} participant
   * @returns {number}
   */
  getMostActiveDay(participant) {
    const dayCounts = new Array(7).fill(0);
    
    this.messages
      .filter(msg => msg.sender === participant)
      .forEach(msg => {
        dayCounts[msg.dayOfWeek]++;
      });

    return dayCounts.indexOf(Math.max(...dayCounts));
  }

  /**
   * Calcule l'activité par heure
   * @returns {Array}
   */
  getHourlyActivity() {
    const hourCounts = new Array(24).fill(0);
    
    this.messages.forEach(message => {
      hourCounts[message.hour]++;
    });

    return hourCounts.map((count, hour) => ({
      hour,
      label: `${hour.toString().padStart(2, '0')}h`,
      messages: count,
      percentage: this.messages.length > 0 ? 
        Math.round((count / this.messages.length) * 100) : 0
    }));
  }

  /**
   * Calcule l'activité par jour de la semaine
   * @returns {Array}
   */
  getDailyActivity() {
    const dayCounts = new Array(7).fill(0);
    const dayNames = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
    
    this.messages.forEach(message => {
      dayCounts[message.dayOfWeek]++;
    });

    return dayCounts.map((count, day) => ({
      day,
      label: dayNames[day],
      messages: count,
      percentage: this.messages.length > 0 ? 
        Math.round((count / this.messages.length) * 100) : 0
    }));
  }

  /**
   * Calcule l'activité mensuelle
   * @returns {Array}
   */
  getMonthlyActivity() {
    if (this.messages.length === 0) return [];

    const monthCounts = {};
    
    this.messages.forEach(message => {
      const monthKey = format(message.date, 'yyyy-MM', { locale: fr });
      monthCounts[monthKey] = (monthCounts[monthKey] || 0) + 1;
    });

    return Object.entries(monthCounts)
      .map(([month, count]) => ({
        month,
        label: format(new Date(month + '-01'), 'MMM yyyy', { locale: fr }),
        messages: count
      }))
      .sort((a, b) => a.month.localeCompare(b.month));
  }

  /**
   * Trouve les mots les plus utilisés
   * @param {number} limit - Nombre de mots à retourner
   * @returns {Array}
   */
  getTopWords(limit = 20) {
    const wordCounts = {};
    const stopWords = new Set([
      'le', 'de', 'et', 'à', 'un', 'il', 'être', 'et', 'en', 'avoir', 'que', 'pour',
      'dans', 'ce', 'son', 'une', 'sur', 'avec', 'ne', 'se', 'pas', 'tout', 'plus',
      'par', 'grand', 'ce', 'le', 'la', 'les', 'des', 'du', 'au', 'aux', 'je', 'tu',
      'il', 'elle', 'nous', 'vous', 'ils', 'elles', 'me', 'te', 'se', 'nous', 'vous',
      'c', 'est', 'a', 'ça', 'oui', 'non', 'ok', 'ah', 'oh', 'eh', 'haha', 'lol',
      'mdr', 'ptdr', 'xd', 'bon', 'bien', 'très', 'trop', 'assez', 'peut', 'être',
      'fait', 'faire', 'dit', 'dire', 'va', 'aller', 'vais', 'vas', 'vont', 'allons'
    ]);

    this.messages.forEach(message => {
      const words = message.text
        .toLowerCase()
        .replace(/[^\w\s]/g, ' ')
        .split(/\s+/)
        .filter(word => word.length > 2 && !stopWords.has(word));
      
      words.forEach(word => {
        wordCounts[word] = (wordCounts[word] || 0) + 1;
      });
    });

    return Object.entries(wordCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([word, count]) => ({ word, count }));
  }

  /**
   * Calcule la durée de conversation
   * @returns {Object}
   */
  getConversationDuration() {
    if (this.messages.length === 0) return null;
    
    const dates = this.messages.map(msg => msg.date).sort();
    const start = dates[0];
    const end = dates[dates.length - 1];
    const durationMs = end - start;
    
    const days = Math.floor(durationMs / (1000 * 60 * 60 * 24));
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);

    return {
      start,
      end,
      durationMs,
      days,
      months,
      years,
      formattedStart: format(start, 'dd MMMM yyyy', { locale: fr }),
      formattedEnd: format(end, 'dd MMMM yyyy', { locale: fr })
    };
  }

  /**
   * Trouve les journées les plus actives
   * @param {number} limit - Nombre de jours à retourner
   * @returns {Array}
   */
  getTopActiveDays(limit = 10) {
    const dayCounts = {};
    
    this.messages.forEach(message => {
      const dayKey = format(message.date, 'yyyy-MM-dd');
      dayCounts[dayKey] = (dayCounts[dayKey] || 0) + 1;
    });

    return Object.entries(dayCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([date, count]) => ({
        date: new Date(date),
        formattedDate: format(new Date(date), 'dd MMMM yyyy', { locale: fr }),
        messages: count
      }));
  }

  /**
   * Calcule les statistiques de réponse
   * @returns {Object}
   */
  getResponseStats() {
    if (this.messages.length < 2) return null;

    const responses = [];
    let totalResponseTime = 0;
    let responseCount = 0;

    for (let i = 1; i < this.messages.length; i++) {
      const currentMsg = this.messages[i];
      const previousMsg = this.messages[i - 1];
      
      // Si c'est une réponse (expéditeur différent)
      if (currentMsg.sender !== previousMsg.sender) {
        const responseTime = currentMsg.timestamp - previousMsg.timestamp;
        // Ignorer les réponses de plus de 24h
        if (responseTime < 24 * 60 * 60 * 1000) {
          responses.push(responseTime);
          totalResponseTime += responseTime;
          responseCount++;
        }
      }
    }

    if (responseCount === 0) return null;

    const averageResponseTime = totalResponseTime / responseCount;
    const medianResponseTime = this.getMedian(responses.sort((a, b) => a - b));

    return {
      averageResponseTime: Math.round(averageResponseTime / 1000 / 60), // en minutes
      medianResponseTime: Math.round(medianResponseTime / 1000 / 60), // en minutes
      fastestResponse: Math.round(Math.min(...responses) / 1000), // en secondes
      slowestResponse: Math.round(Math.max(...responses) / 1000 / 60), // en minutes
      totalResponses: responseCount
    };
  }

  /**
   * Calcule la médiane d'un tableau
   * @param {Array} arr - Tableau trié
   * @returns {number}
   */
  getMedian(arr) {
    const mid = Math.floor(arr.length / 2);
    return arr.length % 2 !== 0 ? arr[mid] : (arr[mid - 1] + arr[mid]) / 2;
  }

  /**
   * Génère un rapport complet
   * @returns {Object}
   */
  generateReport() {
    return {
      basic: this.getBasicStats(),
      participants: this.getParticipantStats(),
      hourly: this.getHourlyActivity(),
      daily: this.getDailyActivity(),
      monthly: this.getMonthlyActivity(),
      topWords: this.getTopWords(30),
      topActiveDays: this.getTopActiveDays(10),
      responses: this.getResponseStats(),
      metadata: {
        generatedAt: new Date(),
        totalAnalyzedMessages: this.messages.length,
        participantCount: this.participants.length,
        dateRange: this.data.dateRange
      }
    };
  }
}

