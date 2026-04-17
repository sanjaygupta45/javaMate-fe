import { useState, useRef, useEffect } from 'react';
import { 
  FileText, 
  Upload, 
  Loader2, 
  X, 
  CheckCircle, 
  AlertCircle,
  FolderOpen,
  Trash2,
  ChevronRight,
  Book,
  Clock
} from 'lucide-react';
import { documentsAPI } from '../services/api';

const KnowledgeBase = ({ isOpen, onClose }) => {
  const [documents, setDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [deletingIds, setDeletingIds] = useState(new Set());
  const [processingMessage, setProcessingMessage] = useState('');
  const [showSpinner, setShowSpinner] = useState(true);
  const fileInputRef = useRef(null);
  const timerRef = useRef(null);
  const spinnerTimeoutRef = useRef(null);

  // Load documents when panel opens
  useEffect(() => {
    if (isOpen) {
      loadDocuments();
    }
  }, [isOpen]);

  const loadDocuments = async () => {
    setIsLoading(true);
    try {
      const docs = await documentsAPI.getDocuments();
      setDocuments(docs.map(doc => ({
        id: doc.documentId,
        name: doc.fileName,
        size: formatFileSize(doc.size),
        uploadedAt: new Date(doc.uploadedAt).toLocaleDateString(),
        contentType: doc.contentType,
        status: 'processed',
      })));
    } catch (error) {
      console.error('Failed to load documents:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileSelect = async (files) => {
    if (!files || files.length === 0) return;
    
    const file = files[0];
    const maxSize = 100 * 1024 * 1024; // 100MB
    
    if (file.size > maxSize) {
      setUploadError(`File size exceeds ${maxSize / (1024 * 1024)}MB limit`);
      return;
    }

    const fileSizeMB = file.size / (1024 * 1024);

    setIsUploading(true);
    setUploadError('');
    setUploadProgress(0);
    setShowSpinner(true);
    setProcessingMessage('');

    // Calculate estimated time based on backend processing:
    // ~100 chunks per MB, batch size 10, 2 sec delay between batches
    // Time = (chunks / batchSize) * delayPerBatch = (MB * 100 / 10) * 2 = MB * 20 seconds
    const CHUNKS_PER_MB = 100;
    const BATCH_SIZE = 10;
    const DELAY_BETWEEN_BATCHES_SEC = 2;
    const estimatedSeconds = Math.max(1, Math.ceil((fileSizeMB * CHUNKS_PER_MB / BATCH_SIZE) * DELAY_BETWEEN_BATCHES_SEC));
    let remainingTime = estimatedSeconds;
    
    setProcessingMessage(`Estimated time: ~${remainingTime}s`);
    
    // Stop spinner after 5 seconds
    spinnerTimeoutRef.current = setTimeout(() => {
      setShowSpinner(false);
    }, 5000);
    
    // Countdown timer
    timerRef.current = setInterval(() => {
      remainingTime -= 1;
      if (remainingTime > 0) {
        setProcessingMessage(`Processing... ~${remainingTime}s remaining`);
      } else {
        setProcessingMessage('Almost done...');
        if (timerRef.current) clearInterval(timerRef.current);
      }
    }, 1000);

    try {
      const result = await documentsAPI.upload(file, (progress) => {
        setUploadProgress(progress);
      });

      // Map API response to document structure
      setDocuments(prev => [
        ...prev,
        {
          id: result.documentId,
          name: result.fileName,
          size: formatFileSize(result.size),
          uploadedAt: new Date(result.uploadedAt).toLocaleDateString(),
          contentType: result.contentType,
          status: 'processed',
        }
      ]);
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to upload file';
      setUploadError(errorMsg);
    } finally {
      // Clear all timers and reset state
      if (timerRef.current) clearInterval(timerRef.current);
      if (spinnerTimeoutRef.current) clearTimeout(spinnerTimeoutRef.current);
      setIsUploading(false);
      setUploadProgress(0);
      setProcessingMessage('');
      setShowSpinner(true);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const removeDocument = async (id) => {
    setDeletingIds(prev => new Set([...prev, id]));
    try {
      await documentsAPI.deleteDocument(id);
      setDocuments(prev => prev.filter(doc => doc.id !== id));
    } catch (error) {
      console.error('Failed to delete document:', error);
      setUploadError('Failed to delete document');
    } finally {
      setDeletingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  };

  return (
    <div
      className={`fixed inset-y-0 right-0 w-full max-w-md bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-l border-slate-700/50 shadow-2xl transform transition-transform duration-300 ease-in-out z-40 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/25">
              <Book size={20} className="text-white" />
            </div>
            <div>
              <h2 className="font-semibold text-white">Knowledge Base</h2>
              <p className="text-xs text-slate-400">Upload documents for context</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-slate-700/50"
          >
            <X size={20} />
          </button>
        </div>

        {/* Upload area */}
        <div className="p-6">
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => fileInputRef.current?.click()}
            className={`relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200 ${
              dragOver
                ? 'border-violet-500 bg-violet-500/10'
                : 'border-slate-600 hover:border-violet-500/50 hover:bg-slate-800/50'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              onChange={(e) => handleFileSelect(e.target.files)}
              className="hidden"
              accept=".pdf,.doc,.docx,.txt,.md,.java"
            />
            
            {isUploading ? (
              <div className="space-y-4">
                {showSpinner ? (
                  <Loader2 size={40} className="mx-auto text-violet-400 animate-spin" />
                ) : (
                  <div className="w-10 h-10 mx-auto rounded-full bg-violet-500/20 flex items-center justify-center">
                    <Clock size={24} className="text-violet-400" />
                  </div>
                )}
                <p className="text-slate-300">Uploading... {uploadProgress}%</p>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-violet-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
                {processingMessage && (
                  <p className="text-amber-400 text-sm">{processingMessage}</p>
                )}
              </div>
            ) : (
              <>
                <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-800 flex items-center justify-center mb-4">
                  <Upload size={28} className="text-violet-400" />
                </div>
                <p className="text-white font-medium mb-1">Drop files here or click to upload</p>
                <p className="text-slate-400 text-sm">PDF, DOC, TXT, MD, Java files up to 30MB</p>
              </>
            )}
          </div>

          {uploadError && (
            <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2">
              <AlertCircle size={18} className="text-red-400 flex-shrink-0" />
              <p className="text-red-400 text-sm">{uploadError}</p>
            </div>
          )}
        </div>

        {/* Documents list */}
        <div className="flex-1 overflow-y-auto px-6 pb-6">
          {isLoading ? (
            <div className="text-center py-12">
              <Loader2 size={32} className="mx-auto text-violet-400 animate-spin mb-4" />
              <p className="text-slate-400 text-sm">Loading documents...</p>
            </div>
          ) : documents.length === 0 ? (
            <div className="text-center py-12">
              <FolderOpen size={48} className="mx-auto text-slate-600 mb-4" />
              <p className="text-slate-400 text-sm">No documents uploaded yet</p>
              <p className="text-slate-500 text-xs mt-1">Upload files to enhance AI responses</p>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs text-slate-400 uppercase tracking-wider font-medium mb-3">
                Uploaded Documents ({documents.length})
              </p>
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  className="group flex items-center gap-3 p-4 bg-slate-800/50 border border-slate-700/50 rounded-xl hover:border-violet-500/30 transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center flex-shrink-0">
                    <FileText size={20} className="text-violet-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{doc.name}</p>
                    <p className="text-slate-400 text-xs">{doc.size} • {doc.uploadedAt}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-emerald-400" />
                    <button
                      onClick={() => removeDocument(doc.id)}
                      disabled={deletingIds.has(doc.id)}
                      className="p-1.5 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all rounded-lg hover:bg-slate-700/50 disabled:opacity-50"
                    >
                      {deletingIds.has(doc.id) ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <Trash2 size={16} />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer tip */}
        <div className="p-4 border-t border-slate-700/50 bg-slate-800/30">
          <div className="flex items-start gap-3 text-slate-400 text-xs">
            <ChevronRight size={16} className="text-violet-400 flex-shrink-0 mt-0.5" />
            <p>
              Uploaded documents are processed and used to provide more accurate, 
              context-aware responses to your Java questions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeBase;
