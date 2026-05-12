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
  Book,
  Clock,
  Sparkles,
  Search,
  Lock,
  Zap,
  FileCode,
  FileType,
  Info
} from 'lucide-react';
import { documentsAPI } from '../services/api';
import { MAX_DOCUMENTS_PER_USER } from '../config/appConfig';
import { extractApiErrorMessage } from '../services/error';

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
  const [showInfo, setShowInfo] = useState(false);
  const [uploadJobs, setUploadJobs] = useState([]);
  const fileInputRef = useRef(null);
  const timerRef = useRef(null);
  const spinnerTimeoutRef = useRef(null);

  // Supported file types
  const supportedTypes = [
    { ext: 'PDF', icon: FileText, color: 'text-red-400' },
    { ext: 'DOC', icon: FileText, color: 'text-blue-400' },
    { ext: 'TXT', icon: FileType, color: 'text-slate-400' },
    { ext: 'MD', icon: FileText, color: 'text-purple-400' },
    { ext: 'JAVA', icon: FileCode, color: 'text-orange-400' },
  ];

  // Load documents when panel opens
  useEffect(() => {
    const fetchDocuments = async () => {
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

    if (isOpen) {
      fetchDocuments();
    }
  }, [isOpen]);



  const refreshDocuments = async () => {
    const docs = await documentsAPI.getDocuments();
    setDocuments(docs.map(doc => ({
      id: doc.documentId,
      name: doc.fileName,
      size: formatFileSize(doc.size),
      uploadedAt: doc.uploadedAt ? new Date(doc.uploadedAt).toLocaleDateString() : 'Unknown',
      contentType: doc.contentType,
      status: 'processed',
    })));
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
    const tempJobId = `${Date.now()}-${file.name}`;
    setUploadJobs((prev) => [
      {
        id: tempJobId,
        fileName: file.name,
        stage: 'uploading',
      },
      ...prev,
    ]);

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
        if (progress >= 100) {
          setUploadJobs((prev) => prev.map((job) =>
            job.id === tempJobId ? { ...job, stage: 'indexing' } : job
          ));
        }
      });

      setUploadJobs((prev) => prev.map((job) =>
        job.id === tempJobId
          ? { ...job, stage: 'ready', documentId: result.documentId }
          : job
      ));

      await refreshDocuments();
    } catch (error) {
      const errorMsg = extractApiErrorMessage(error, 'Failed to upload file');
      setUploadError(errorMsg);
      setUploadJobs((prev) => prev.map((job) =>
        job.id === tempJobId ? { ...job, stage: 'failed', error: errorMsg } : job
      ));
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
      setUploadError(extractApiErrorMessage(error, 'Failed to delete document'));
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
              <p className="text-xs text-slate-400">
                {documents.length}/{MAX_DOCUMENTS_PER_USER} documents used
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowInfo(!showInfo)}
              className={`p-2 transition-colors rounded-lg ${
                showInfo 
                  ? 'text-violet-400 bg-violet-500/10' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
              title="About Knowledge Base"
            >
              <Info size={18} />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-slate-700/50"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {uploadJobs.length > 0 && (
          <div className="px-6 pb-2 space-y-2">
            {uploadJobs.slice(0, 3).map((job) => (
              <div key={job.id} className="rounded-lg border border-slate-700/50 bg-slate-800/40 p-2 text-xs text-slate-300">
                <p className="truncate">{job.fileName}</p>
                <p className="text-slate-400 mt-1">
                  Stage: {job.stage}
                  {job.error ? ` · ${job.error}` : ''}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Info Section (collapsible) */}
        {showInfo && (
          <div className="px-6 py-4 bg-violet-500/5 border-b border-violet-500/20">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-violet-500/20 flex items-center justify-center shrink-0">
                <Sparkles size={16} className="text-violet-400" />
              </div>
              <div>
                <h3 className="text-white font-medium text-sm mb-1">What is the Knowledge Base?</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Upload your Java notes, textbooks, project docs, or code files. 
                  JavaMate will analyze and use them to give you personalized, context-aware answers.
                </p>
              </div>
            </div>
            
            {/* Benefits */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="flex items-center gap-2 p-2 bg-slate-800/50 rounded-lg">
                <Search size={14} className="text-violet-400" />
                <span className="text-xs text-slate-300">Smart Search</span>
              </div>
              <div className="flex items-center gap-2 p-2 bg-slate-800/50 rounded-lg">
                <Zap size={14} className="text-amber-400" />
                <span className="text-xs text-slate-300">Faster Answers</span>
              </div>
              <div className="flex items-center gap-2 p-2 bg-slate-800/50 rounded-lg">
                <Lock size={14} className="text-emerald-400" />
                <span className="text-xs text-slate-300">Private & Secure</span>
              </div>
              <div className="flex items-center gap-2 p-2 bg-slate-800/50 rounded-lg">
                <Book size={14} className="text-cyan-400" />
                <span className="text-xs text-slate-300">Your Context</span>
              </div>
            </div>

            {/* Supported file types */}
            <div>
              <p className="text-xs text-slate-500 mb-2">Supported formats:</p>
              <div className="flex flex-wrap gap-2">
                {supportedTypes.map((type) => (
                  <div 
                    key={type.ext} 
                    className="flex items-center gap-1.5 px-2 py-1 bg-slate-800/50 rounded-md"
                  >
                    <type.icon size={12} className={type.color} />
                    <span className="text-xs text-slate-300">.{type.ext.toLowerCase()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Upload area */}
        <div className="p-6">
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            role="button"
            tabIndex={0}
            aria-label="Upload document"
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
                <p className="text-slate-300">Uploading & Processing...</p>
                <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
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
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-violet-500/20 to-purple-500/20 border border-violet-500/30 flex items-center justify-center mb-4">
                  <Upload size={28} className="text-violet-400" />
                </div>
                <p className="text-white font-medium mb-1">Drop files here or click to upload</p>
                <p className="text-slate-400 text-sm mb-3">PDF, DOC, TXT, MD, Java files up to 100MB</p>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-violet-500/10 border border-violet-500/20 rounded-full">
                  <Sparkles size={14} className="text-violet-400" />
                  <span className="text-xs text-violet-300">AI will process your files</span>
                </div>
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
            <div className="text-center py-8">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center mb-4">
                <FolderOpen size={32} className="text-slate-600" />
              </div>
              <p className="text-white font-medium mb-2">No documents yet</p>
              <p className="text-slate-400 text-sm mb-4">Upload your first document to get started</p>
              
              {/* Benefits when empty */}
              <div className="text-left space-y-2 max-w-xs mx-auto">
                <div className="flex items-center gap-3 p-3 bg-slate-800/30 rounded-lg">
                  <CheckCircle size={16} className="text-emerald-400 shrink-0" />
                  <span className="text-slate-300 text-sm">Get answers from your notes</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-slate-800/30 rounded-lg">
                  <CheckCircle size={16} className="text-emerald-400 shrink-0" />
                  <span className="text-slate-300 text-sm">Reference your course materials</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-slate-800/30 rounded-lg">
                  <CheckCircle size={16} className="text-emerald-400 shrink-0" />
                  <span className="text-slate-300 text-sm">Analyze your Java projects</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs text-slate-400 uppercase tracking-wider font-medium mb-3">
                Your Documents ({documents.length})
              </p>
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  className="group flex items-center gap-3 p-4 bg-slate-800/50 border border-slate-700/50 rounded-xl hover:border-violet-500/30 transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500/20 to-purple-500/20 border border-violet-500/30 flex items-center justify-center flex-shrink-0">
                    <FileText size={20} className="text-violet-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{doc.name}</p>
                    <p className="text-slate-400 text-xs">{doc.size} • {doc.uploadedAt}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 px-2 py-1 bg-emerald-500/10 rounded-full">
                      <CheckCircle size={12} className="text-emerald-400" />
                      <span className="text-emerald-400 text-xs">Ready</span>
                    </div>
                    <button
                      onClick={() => removeDocument(doc.id)}
                      disabled={deletingIds.has(doc.id)}
                      className="p-1.5 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all rounded-lg hover:bg-slate-700/50 disabled:opacity-50"
                      title="Delete document"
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
          <div className="flex items-center gap-3 text-slate-400">
            <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center shrink-0">
              <Sparkles size={14} className="text-violet-400" />
            </div>
            <p className="text-xs">
              <span className="text-violet-400 font-medium">Pro tip:</span> Upload your lecture notes or textbook chapters for exam-focused answers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeBase;
