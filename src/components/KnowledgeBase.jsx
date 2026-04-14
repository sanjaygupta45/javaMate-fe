import { useState, useRef } from 'react';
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
  Book
} from 'lucide-react';
import { documentsAPI } from '../services/api';

const KnowledgeBase = ({ isOpen, onClose }) => {
  const [documents, setDocuments] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileSelect = async (files) => {
    if (!files || files.length === 0) return;
    
    const file = files[0];
    const maxSize = 30 * 1024 * 1024; // 30MB
    
    if (file.size > maxSize) {
      setUploadError('File size exceeds 30MB limit');
      return;
    }

    setIsUploading(true);
    setUploadError('');
    setUploadProgress(0);

    try {
      const result = await documentsAPI.upload(file, (progress) => {
        setUploadProgress(progress);
      });

      setDocuments(prev => [
        ...prev,
        {
          id: Date.now(),
          name: file.name,
          size: formatFileSize(file.size),
          uploadedAt: new Date().toLocaleDateString(),
          status: 'processed',
          ...result,
        }
      ]);
    } catch (error) {
      setUploadError(error.response?.data?.message || 'Failed to upload file');
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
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

  const removeDocument = (id) => {
    setDocuments(prev => prev.filter(doc => doc.id !== id));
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
                <Loader2 size={40} className="mx-auto text-violet-400 animate-spin" />
                <p className="text-slate-300">Uploading... {uploadProgress}%</p>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-violet-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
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
          {documents.length === 0 ? (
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
                      className="p-1.5 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all rounded-lg hover:bg-slate-700/50"
                    >
                      <Trash2 size={16} />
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
