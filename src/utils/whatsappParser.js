import { parse, format, isValid } from 'date-fns';
import { fr } from 'date-fns/locale';

/**
 * Parseur pour les fichiers d'export WhatsApp
 * Supporte les formats français et anglais
 */
export class WhatsAppParser {
  constructor() {
    // Expressions régulières pour différents formats de date WhatsApp
    this.datePatterns = [
      // Format français: [12/09/2025, 09:32:45] Nom: Message
      /^\[(\d{1,2}\/\d{1,2}\/\d{4}),\s(\d{1,2}:\d{2}(?::\d{2})?)\]\s([^:]+):\s(.*)$/,
      // Format anglais: [9/12/2025, 9:32:45 AM] Name: Message
      /^\[(\d{1,2}\/\d{1,2}\/\d{4}),\s(\d{1,2}:\d{2}(?::\d{2})?\s(?:AM|PM))\]\s([^:]+):\s(.*)$/,
      // Format alternatif: 12/09/2025, 09:32 - Nom: Message
      /^(\d{1,2}\/\d{1,2}\/\d{4}),\s(\d{1,2}:\d{2}(?::\d{2})?)\s-\s([^:]+):\s(.*)$/
    ];
    
    this.systemMessages = [
      'Messages et appels sont chiffrés de bout en bout',
      'Les messages dans ce chat ainsi que les appels sont sécurisés',
      'a changé le sujet',
      'a quitté',
      'a été ajouté',
      'a été supprimé',
      'Vous avez quitté',
      'Ce message a été supprimé',
      '<Média omis>',
      'image omise',
      'vidéo omise',
      'audio omis',
      'document omis',
      'contact omis',
      'localisation omise'
    ];
  }

  /**
   * Parse le contenu d'un fichier WhatsApp
   * @param {string} content - Contenu du fichier texte
   * @returns {Object} Données parsées
   */
  parseWhatsAppFile(content) {
    const lines = content.split('\n');
    const messages = [];
    const participants = new Set();
    let currentMessage = null;
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      const parsedLine = this.parseLine(line);
      
      if (parsedLine) {
        // Nouvelle message
        if (currentMessage) {
          messages.push(currentMessage);
        }
        
        currentMessage = parsedLine;
        participants.add(parsedLine.sender);
      } else if (currentMessage) {
        // Continuation du message précédent (message multiligne)
        currentMessage.text += '\n' + line;
      }
    }
    
    // Ajouter le dernier message
    if (currentMessage) {
      messages.push(currentMessage);
    }

    // Filtrer les messages système
    const filteredMessages = messages.filter(msg => !this.isSystemMessage(msg.text));
    
    return {
      messages: filteredMessages,
      participants: Array.from(participants),
      totalMessages: filteredMessages.length,
      dateRange: this.getDateRange(filteredMessages),
      rawMessageCount: messages.length
    };
  }

  /**
   * Parse une ligne individuelle
   * @param {string} line - Ligne à parser
   * @returns {Object|null} Message parsé ou null
   */
  parseLine(line) {
    for (const pattern of this.datePatterns) {
      const match = line.match(pattern);
      if (match) {
        const [, dateStr, timeStr, sender, text] = match;
        
        // Construire la date complète
        const dateTimeStr = `${dateStr} ${timeStr}`;
        const parsedDate = this.parseDate(dateTimeStr);
        
        if (parsedDate && isValid(parsedDate)) {
          return {
            date: parsedDate,
            sender: sender.trim(),
            text: text.trim(),
            timestamp: parsedDate.getTime(),
            hour: parsedDate.getHours(),
            dayOfWeek: parsedDate.getDay(),
            wordCount: this.countWords(text),
            characterCount: text.length
          };
        }
      }
    }
    return null;
  }

  /**
   * Parse différents formats de date
   * @param {string} dateTimeStr - String de date/heure
   * @returns {Date|null} Date parsée
   */
  parseDate(dateTimeStr) {
    const formats = [
      'dd/MM/yyyy HH:mm:ss',
      'dd/MM/yyyy HH:mm',
      'M/d/yyyy h:mm:ss a',
      'M/d/yyyy h:mm a',
      'd/M/yyyy HH:mm:ss',
      'd/M/yyyy HH:mm'
    ];

    for (const formatStr of formats) {
      try {
        const parsed = parse(dateTimeStr, formatStr, new Date(), { locale: fr });
        if (isValid(parsed)) {
          return parsed;
        }
      } catch (error) {
        // Continue avec le format suivant
      }
    }
    
    return null;
  }

  /**
   * Vérifie si un message est un message système
   * @param {string} text - Texte du message
   * @returns {boolean}
   */
  isSystemMessage(text) {
    return this.systemMessages.some(sysMsg => 
      text.toLowerCase().includes(sysMsg.toLowerCase())
    );
  }

  /**
   * Compte les mots dans un texte
   * @param {string} text - Texte à analyser
   * @returns {number}
   */
  countWords(text) {
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
  }

  /**
   * Obtient la plage de dates des messages
   * @param {Array} messages - Liste des messages
   * @returns {Object}
   */
  getDateRange(messages) {
    if (messages.length === 0) return null;
    
    const dates = messages.map(msg => msg.date).sort();
    return {
      start: dates[0],
      end: dates[dates.length - 1],
      duration: dates[dates.length - 1] - dates[0]
    };
  }

  /**
   * Valide le format d'un fichier WhatsApp
   * @param {string} content - Contenu à valider
   * @returns {Object} Résultat de validation
   */
  validateWhatsAppFile(content) {
    const lines = content.split('\n').filter(line => line.trim());
    if (lines.length === 0) {
      return { valid: false, error: 'Le fichier est vide' };
    }

    let validLines = 0;
    for (let i = 0; i < Math.min(10, lines.length); i++) {
      if (this.parseLine(lines[i])) {
        validLines++;
      }
    }

    if (validLines === 0) {
      return { 
        valid: false, 
        error: 'Ce fichier ne semble pas être un export WhatsApp valide' 
      };
    }

    return { valid: true, confidence: validLines / Math.min(10, lines.length) };
  }
}

