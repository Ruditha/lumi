
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, 
  FileText, 
  Shield, 
  PenTool,
  Clock,
  Filter,
  Search,
  Eye,
  Trash2,
  Calendar,
  Volume2,
  Tag,
  Zap,
  Target,
  TrendingUp
} from 'lucide-react'
import toast from 'react-hot-toast'
import { lumi } from '../lib/lumi'

const History: React.FC = () => {
  const [documents, setDocuments] = useState<any[]>([])
  const [filteredDocuments, setFilteredDocuments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const { list } = await lumi.entities.documents.list()
        const sortedDocs = list.sort((a: any, b: any) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
        setDocuments(sortedDocs)
        setFilteredDocuments(sortedDocs)
      } catch (error) {
        console.error('Failed to fetch history:', error)
        toast.error('Failed to load analysis history')
      } finally {
        setLoading(false)
      }
    }

    fetchHistory()
  }, [])

  useEffect(() => {
    let filtered = documents

    // Apply type filter
    if (filterType !== 'all') {
      filtered = filtered.filter((doc: any) => doc.analysisType === filterType)
    }

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter((doc: any) =>
        doc.originalFileName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.summary?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.documentType?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredDocuments(filtered)
  }, [documents, searchTerm, filterType])

  const getAnalysisIcon = (analysisType: string) => {
    switch (analysisType) {
      case 'document_analysis':
        return FileText
      case 'criminal_case_analysis':
        return Shield
      case 'document_generation':
        return PenTool
      default:
        return FileText
    }
  }

  const getAnalysisColorClasses = (analysisType: string) => {
    switch (analysisType) {
      case 'document_analysis':
        return {
          bg: 'bg-blue-100',
          text: 'text-blue-600',
          badge: 'bg-blue-100 text-blue-700',
          border: 'border-blue-200'
        }
      case 'criminal_case_analysis':
        return {
          bg: 'bg-red-100',
          text: 'text-red-600',
          badge: 'bg-red-100 text-red-700',
          border: 'border-red-200'
        }
      case 'document_generation':
        return {
          bg: 'bg-green-100',
          text: 'text-green-600',
          badge: 'bg-green-100 text-green-700',
          border: 'border-green-200'
        }
      default:
        return {
          bg: 'bg-gray-100',
          text: 'text-gray-600',
          badge: 'bg-gray-100 text-gray-700',
          border: 'border-gray-200'
        }
    }
  }

  const getAnalysisLabel = (analysisType: string) => {
    switch (analysisType) {
      case 'document_analysis':
        return 'Smart Document Analysis'
      case 'criminal_case_analysis':
        return '⚡ Fast Criminal Case Analysis'
      case 'document_generation':
        return 'Document Generation'
      default:
        return 'Analysis'
    }
  }

  const getTtsLanguageLabel = (langCode: string) => {
    const langMap: Record<string, string> = {
      'en': 'English',
      'hi': 'हिंदी',
      'ta': 'தமிழ்',
      'te': 'తెలుగు',
      'kn': 'ಕನ್ನಡ'
    }
    return langMap[langCode] || 'English'
  }

  const getProcessingTime = (doc: any) => {
    if (doc.analysisResults?.processingTime) {
      return `${(doc.analysisResults.processingTime / 1000).toFixed(1)}s`
    }
    return 'N/A'
  }

  const deleteDocument = async (documentId: string) => {
    if (!confirm('Are you sure you want to delete this analysis?')) return

    try {
      // Find the document to delete
      const docToDelete = documents.find(doc => doc.documentId === documentId)
      if (!docToDelete) {
        toast.error('Document not found')
        return
      }

      // Delete from database
      await lumi.entities.documents.delete(docToDelete._id)
      
      // Update local state
      const updatedDocs = documents.filter(doc => doc.documentId !== documentId)
      setDocuments(updatedDocs)
      
      toast.success('Analysis deleted successfully')
    } catch (error) {
      console.error('Failed to delete document:', error)
      toast.error('Failed to delete analysis')
    }
  }

  const filterOptions = [
    { value: 'all', label: 'All Analyses', icon: FileText },
    { value: 'document_analysis', label: 'Smart Document Analysis', icon: FileText },
    { value: 'criminal_case_analysis', label: '⚡ Fast Criminal Cases', icon: Shield },
    { value: 'document_generation', label: 'Generated Documents', icon: PenTool }
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading enhanced analysis history...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Enhanced Header */}
      <div className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link
                to="/"
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </Link>
              <div>
                <h1 className="text-xl font-bold text-gray-900">⚡ Enhanced Analysis History</h1>
                <p className="text-sm text-gray-600">View your past analyses with performance metrics and TTS support</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-sm text-green-600">
              <TrendingUp className="w-4 h-4" />
              <span>Performance Optimized</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Enhanced Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search analyses..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Filter */}
            <div className="flex items-center space-x-3">
              <Filter className="w-4 h-4 text-gray-500" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {filterOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Results */}
        {filteredDocuments.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg p-12 text-center"
          >
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No analyses found</h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || filterType !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'Start by analyzing your first legal document'
              }
            </p>
            <Link
              to="/"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Start Analysis
            </Link>
          </motion.div>
        ) : (
          <div className="grid gap-6">
            {filteredDocuments.map((document, index) => {
              const AnalysisIcon = getAnalysisIcon(document.analysisType)
              const colorClasses = getAnalysisColorClasses(document.analysisType)
              
              return (
                <motion.div
                  key={document.documentId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border border-gray-100"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className={`${colorClasses.bg} rounded-xl p-3`}>
                        <AnalysisIcon className={`w-6 h-6 ${colorClasses.text}`} />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-gray-900 truncate">
                            {document.originalFileName || 'Untitled Document'}
                          </h3>
                          <span className={`px-2 py-1 text-xs font-medium ${colorClasses.badge} rounded-full`}>
                            {getAnalysisLabel(document.analysisType)}
                          </span>
                          {document.analysisResults?.optimizedAnalysis && (
                            <div className="flex items-center space-x-1 bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                              <Zap className="w-3 h-3" />
                              <span>Optimized</span>
                            </div>
                          )}
                        </div>
                        
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                          {document.summary || 'No summary available'}
                        </p>
                        
                        {/* Enhanced Performance Metrics */}
                        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 mb-3">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{new Date(document.createdAt).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{new Date(document.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                          {document.analysisResults?.processingTime && (
                            <div className="flex items-center space-x-1 text-green-600">
                              <Zap className="w-3 h-3" />
                              <span>{getProcessingTime(document)} processing</span>
                            </div>
                          )}
                          {document.analysisResults?.confidence && (
                            <div className="flex items-center space-x-1 text-blue-600">
                              <Target className="w-3 h-3" />
                              <span>{Math.round(document.analysisResults.confidence * 100)}% accuracy</span>
                            </div>
                          )}
                          {document.analysisResults?.keyPointsExtracted > 0 && (
                            <div className="flex items-center space-x-1">
                              <Tag className="w-3 h-3" />
                              <span>{document.analysisResults.keyPointsExtracted} key points</span>
                            </div>
                          )}
                          {document.analysisResults?.ttsLanguage && document.analysisResults.ttsLanguage !== 'en' && (
                            <div className="flex items-center space-x-1">
                              <Volume2 className="w-3 h-3" />
                              <span>TTS: {getTtsLanguageLabel(document.analysisResults.ttsLanguage)}</span>
                            </div>
                          )}
                        </div>

                        {/* Key Points Preview */}
                        {document.keyPoints && document.keyPoints.length > 0 && (
                          <div className={`bg-gray-50 rounded-lg p-3 mt-2 border ${colorClasses.border}`}>
                            <p className="text-xs font-medium text-gray-700 mb-1">Key Points Preview:</p>
                            <div className="flex flex-wrap gap-1">
                              {document.keyPoints.slice(0, 3).map((point: any, idx: number) => (
                                <span key={idx} className={`text-xs px-2 py-1 rounded border ${colorClasses.badge}`}>
                                  {point.type.replace('_', ' ')}
                                  {point.priority === 'critical' && ' ⚠️'}
                                </span>
                              ))}
                              {document.keyPoints.length > 3 && (
                                <span className="text-xs text-gray-500">+{document.keyPoints.length - 3} more</span>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Case Classification for Criminal Cases */}
                        {document.analysisResults?.caseClassification && (
                          <div className="bg-red-50 border border-red-200 rounded-lg p-2 mt-2">
                            <p className="text-xs font-medium text-red-800">
                              {document.analysisResults.caseClassification}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 ml-4">
                      <Link
                        to={`/results/${document.documentId}`}
                        className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                        title="View Results"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => deleteDocument(document.documentId)}
                        className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                        title="Delete Analysis"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default History
