import JSZip from 'jszip';

/**
 * Utilitaire pour extraire les fichiers WhatsApp depuis un zip
 */
export class ZipExtractor {
  constructor() {
    this.supportedTextFiles = ['.txt'];
  }

  /**
   * Extrait le contenu d'un fichier zip WhatsApp
   * @param {File} zipFile - Fichier zip à extraire
   * @returns {Promise<Object>} Contenu extrait
   */
  async extractWhatsAppZip(zipFile) {
    try {
      const zip = new JSZip();
      const zipContent = await zip.loadAsync(zipFile);
      
      // Rechercher le fichier de conversation (.txt)
      const textFile = this.findConversationFile(zipContent.files);
      
      if (!textFile) {
        throw new Error('Aucun fichier de conversation trouvé dans l\'archive');
      }

      // Extraire le contenu du fichier texte
      const conversationContent = await zipContent.file(textFile.name).async('string');
      
      // Compter les médias
      const mediaFiles = this.countMediaFiles(zipContent.files);
      
      return {
        conversationText: conversationContent,
        fileName: textFile.name,
        mediaCount: mediaFiles,
        extractedAt: new Date(),
        originalZipName: zipFile.name
      };
      
    } catch (error) {
      throw new Error(`Erreur lors de l'extraction du zip: ${error.message}`);
    }
  }

  /**
   * Trouve le fichier de conversation dans l'archive
   * @param {Object} files - Fichiers de l'archive
   * @returns {Object|null} Fichier de conversation trouvé
   */
  findConversationFile(files) {
    const fileNames = Object.keys(files);
    
    // Rechercher les fichiers .txt (conversation)
    const textFiles = fileNames.filter(name => {
      const file = files[name];
      return !file.dir && name.toLowerCase().endsWith('.txt');
    });

    if (textFiles.length === 0) {
      return null;
    }

    // Prendre le plus gros fichier .txt (probablement la conversation)
    let largestFile = null;
    let largestSize = 0;

    for (const fileName of textFiles) {
      const file = files[fileName];
      if (file._data && file._data.uncompressedSize > largestSize) {
        largestSize = file._data.uncompressedSize;
        largestFile = { name: fileName, file };
      }
    }

    return largestFile || { name: textFiles[0], file: files[textFiles[0]] };
  }

  /**
   * Compte les fichiers médias dans l'archive
   * @param {Object} files - Fichiers de l'archive
   * @returns {Object} Comptage des médias
   */
  countMediaFiles(files) {
    const mediaExtensions = {
      images: ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp'],
      videos: ['.mp4', '.avi', '.mov', '.mkv', '.webm', '.3gp'],
      audios: ['.mp3', '.wav', '.aac', '.ogg', '.m4a', '.opus'],
      documents: ['.pdf', '.doc', '.docx', '.txt', '.xls', '.xlsx', '.ppt', '.pptx']
    };

    const counts = {
      images: 0,
      videos: 0,
      audios: 0,
      documents: 0,
      other: 0,
      total: 0
    };

    Object.keys(files).forEach(fileName => {
      const file = files[fileName];
      if (file.dir) return; // Ignorer les dossiers

      const extension = '.' + fileName.split('.').pop().toLowerCase();
      let categorized = false;

      // Catégoriser le fichier
      for (const [category, extensions] of Object.entries(mediaExtensions)) {
        if (extensions.includes(extension)) {
          counts[category]++;
          categorized = true;
          break;
        }
      }

      if (!categorized && extension !== '.txt') {
        counts.other++;
      }

      if (extension !== '.txt') {
        counts.total++;
      }
    });

    return counts;
  }

  /**
   * Valide qu'un fichier zip contient une conversation WhatsApp
   * @param {File} zipFile - Fichier zip à valider
   * @returns {Promise<Object>} Résultat de validation
   */
  async validateWhatsAppZip(zipFile) {
    try {
      const zip = new JSZip();
      const zipContent = await zip.loadAsync(zipFile);
      
      const textFile = this.findConversationFile(zipContent.files);
      
      if (!textFile) {
        return {
          valid: false,
          error: 'Aucun fichier de conversation (.txt) trouvé dans l\'archive'
        };
      }

      // Vérifier rapidement le contenu du fichier texte
      const content = await zipContent.file(textFile.name).async('string');
      const lines = content.split('\n').slice(0, 5); // Vérifier les 5 premières lignes
      
      // Vérifier le format WhatsApp
      const whatsappPattern = /^\[?\d{1,2}\/\d{1,2}\/\d{4}/;
      const validLines = lines.filter(line => whatsappPattern.test(line.trim()));
      
      if (validLines.length === 0) {
        return {
          valid: false,
          error: 'Le fichier ne semble pas être un export WhatsApp valide'
        };
      }

      const mediaCount = this.countMediaFiles(zipContent.files);
      
      return {
        valid: true,
        fileName: textFile.name,
        mediaCount,
        confidence: validLines.length / lines.length
      };
      
    } catch (error) {
      return {
        valid: false,
        error: `Impossible de lire l'archive: ${error.message}`
      };
    }
  }

  /**
   * Obtient des informations sur l'archive sans l'extraire complètement
   * @param {File} zipFile - Fichier zip
   * @returns {Promise<Object>} Informations sur l'archive
   */
  async getZipInfo(zipFile) {
    try {
      const zip = new JSZip();
      const zipContent = await zip.loadAsync(zipFile);
      
      const files = Object.keys(zipContent.files).filter(name => !zipContent.files[name].dir);
      const textFile = this.findConversationFile(zipContent.files);
      const mediaCount = this.countMediaFiles(zipContent.files);
      
      return {
        totalFiles: files.length,
        conversationFile: textFile?.name || null,
        mediaCount,
        zipSize: zipFile.size,
        zipName: zipFile.name
      };
      
    } catch (error) {
      throw new Error(`Impossible d'analyser l'archive: ${error.message}`);
    }
  }
}
