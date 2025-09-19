import React, { useRef, useState } from 'react';
import { Upload, FileText, AlertCircle, Loader2, Archive, Image, Video, Music, FileIcon } from 'lucide-react';
import { ZipExtractor } from '../utils/zipExtractor';

const FileUploader = ({ onFileUpload, loading, error }) => {
  const fileInputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const [zipInfo, setZipInfo] = useState(null);
  const [processingZip, setProcessingZip] = useState(false);

  const handleFileSelect = async (file) => {
    if (!file) return;
    
    // Vérifier l'extension
    const validExtensions = ['.txt', '.zip'];
    const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
    
    if (!validExtensions.includes(fileExtension)) {
      alert('Veuillez sélectionner un fichier .txt ou .zip d\'export WhatsApp');
      return;
    }

    // Si c'est un fichier zip, l'extraire
    if (fileExtension === '.zip') {
      await handleZipFile(file);
      return;
    }

    // Fichier .txt normal
    onFileUpload(file);
  };

  const handleZipFile = async (zipFile) => {
    setProcessingZip(true);
    setZipInfo(null);
    
    try {
      const extractor = new ZipExtractor();
      
      // Valider le zip
      const validation = await extractor.validateWhatsAppZip(zipFile);
      if (!validation.valid) {
        throw new Error(validation.error);
      }
      
      // Obtenir les infos du zip
      const info = await extractor.getZipInfo(zipFile);
      setZipInfo(info);
      
      // Extraire le contenu
      const extracted = await extractor.extractWhatsAppZip(zipFile);
      
      // Créer un objet File virtuel avec le contenu extrait
      const virtualFile = new File([extracted.conversationText], extracted.fileName, {
        type: 'text/plain'
      });
      
      // Ajouter les métadonnées d'extraction
      virtualFile.extractedFrom = zipFile.name;
      virtualFile.mediaCount = extracted.mediaCount;
      virtualFile.extractedAt = extracted.extractedAt;
      
      onFileUpload(virtualFile);
      
    } catch (err) {
      alert(`Erreur lors de l'extraction du fichier zip: ${err.message}`);
    } finally {
      setProcessingZip(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div
        className={`
          relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 cursor-pointer
          ${dragOver 
            ? 'border-whatsapp-green bg-whatsapp-light' 
            : 'border-gray-300 hover:border-whatsapp-green hover:bg-gray-50'
          }
          ${loading ? 'pointer-events-none opacity-50' : ''}
        `}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={handleClick}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".txt,.zip"
          onChange={handleFileChange}
          className="hidden"
          disabled={loading}
        />
        
        <div className="space-y-4">
          {loading || processingZip ? (
            <div className="flex flex-col items-center gap-4">
              <Loader2 size={48} className="text-whatsapp-green animate-spin" />
              <div>
                <p className="text-lg font-medium text-gray-700">
                  {processingZip ? 'Extraction du fichier zip...' : 'Analyse en cours...'}
                </p>
                <p className="text-gray-500">
                  {processingZip ? 'Décompression et analyse du contenu' : 'Traitement de votre fichier WhatsApp'}
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex justify-center">
                <div className="bg-whatsapp-green p-4 rounded-full">
                  <Upload size={32} className="text-white" />
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Importez votre fichier WhatsApp
                </h3>
                <p className="text-gray-600 mb-4">
                  Glissez-déposez votre fichier .txt d'export ou cliquez pour le sélectionner
                </p>
              </div>
              
              <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <FileText size={16} />
                  <span>.txt</span>
                </div>
                <div className="flex items-center gap-1">
                  <Archive size={16} />
                  <span>.zip</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Informations sur le fichier zip extrait */}
      {zipInfo && (
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start gap-3">
            <Archive size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-medium text-blue-800 mb-2">Archive extraite avec succès</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-700">
                <div>
                  <p><strong>Fichier de conversation :</strong> {zipInfo.conversationFile}</p>
                  <p><strong>Taille de l'archive :</strong> {(zipInfo.zipSize / 1024 / 1024).toFixed(1)} MB</p>
                </div>
                <div>
                  <p><strong>Médias trouvés :</strong> {zipInfo.mediaCount.total}</p>
                  {zipInfo.mediaCount.total > 0 && (
                    <div className="flex gap-3 mt-1">
                      {zipInfo.mediaCount.images > 0 && (
                        <span className="flex items-center gap-1">
                          <Image size={14} />
                          {zipInfo.mediaCount.images}
                        </span>
                      )}
                      {zipInfo.mediaCount.videos > 0 && (
                        <span className="flex items-center gap-1">
                          <Video size={14} />
                          {zipInfo.mediaCount.videos}
                        </span>
                      )}
                      {zipInfo.mediaCount.audios > 0 && (
                        <span className="flex items-center gap-1">
                          <Music size={14} />
                          {zipInfo.mediaCount.audios}
                        </span>
                      )}
                      {zipInfo.mediaCount.documents > 0 && (
                        <span className="flex items-center gap-1">
                          <FileIcon size={14} />
                          {zipInfo.mediaCount.documents}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
          <AlertCircle size={20} className="text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-medium text-red-800">Erreur lors de l'import</h4>
            <p className="text-red-700 text-sm mt-1">{error}</p>
            <div className="mt-3 text-sm text-red-600">
              <p className="font-medium">Conseils :</p>
              <ul className="list-disc list-inside mt-1 space-y-1">
                <li>Vérifiez que c'est bien un fichier d'export WhatsApp</li>
                <li>Assurez-vous que le fichier n'est pas vide</li>
                <li>Essayez d'exporter une conversation différente</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-500">
          Exemple de format attendu :<br />
          <code className="bg-gray-100 px-2 py-1 rounded text-xs">
            [12/09/2025, 09:32:45] Contact: Message de test
          </code>
        </p>
      </div>
    </div>
  );
};

export default FileUploader;

