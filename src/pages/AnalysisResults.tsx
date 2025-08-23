
import React, { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, 
  Download, 
  Share2, 
  Calendar, 
  FileText, 
  Shield, 
  PenTool,
  Clock,
  Tag,
  BookOpen,
  Scale,
  AlertCircle,
  CheckCircle,
  Copy,
  Volume2,
  Play,
  Pause,
  DollarSign,
  AlertTriangle,
  Info,
  Zap,
  HelpCircle,
  Edit3
} from 'lucide-react'
import toast from 'react-hot-toast'
import { lumi } from '../lib/lumi'
import DocumentEditor from '../components/DocumentEditor'

const AnalysisResults: React.FC = () => {
  const { documentId } = useParams<{ documentId: string }>()
  const [document, setDocument] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('summary')
  const [isPlaying, setIsPlaying] = useState(false)
  const [showEditor, setShowEditor] = useState(false)

  useEffect(() => {
    const fetchDocument = async () => {
      if (!documentId) return
      
      try {
        const { list } = await lumi.entities.documents.list()
        const foundDoc = list.find((doc: any) => doc.documentId === documentId)
        
        if (foundDoc) {
          setDocument(foundDoc)
        } else {
          toast.error('Document not found')
        }
      } catch (error) {
        console.error('Failed to fetch document:', error)
        toast.error('Failed to load analysis results')
      } finally {
        setLoading(false)
      }
    }

    fetchDocument()
  }, [documentId])

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard')
  }

  // Enhanced TTS with Tamil API integration using provided API key
  const speakText = async (text: string) => {
    if (isPlaying) {
      speechSynthesis.cancel()
      setIsPlaying(false)
      return
    }

    const ttsLang = document?.analysisResults?.ttsLanguage || 'en'
    
    try {
      setIsPlaying(true)

      // Tamil TTS using provided API key
      if (ttsLang === 'ta') {
        const TAMIL_API_KEY = 'dANsI7IFkvFBOZKM0Fo6M4XeE3zXE09Q'
        
        try {
          const response = await fetch('https://api.voicerss.org/', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
              key: TAMIL_API_KEY,
              hl: 'ta-in',
              src: text,
              f: '44khz_16bit_stereo',
              c: 'mp3'
            })
          })

          if (response.ok) {
            const audioBlob = await response.blob()
            const audioUrl = URL.createObjectURL(audioBlob)
            const audio = new Audio(audioUrl)
            
            audio.onplay = () => {
              toast.success('Playing in Tamil')
            }
            
            audio.onended = () => {
              setIsPlaying(false)
              URL.revokeObjectURL(audioUrl)
            }
            
            audio.onerror = () => {
              setIsPlaying(false)
              throw new Error('Tamil audio playback failed')
            }
            
            await audio.play()
            return
          }
        } catch (error) {
          console.error('Tamil TTS API error:', error)
          // Fall back to browser TTS
        }
      }

      // Browser TTS for other languages with enhanced voice selection
      speechSynthesis.cancel()

      const utterance = new SpeechSynthesisUtterance(text)
      
      const langConfig = {
        'en': { lang: 'en-US', voiceName: 'Microsoft Zira' },
        'hi': { lang: 'hi-IN', voiceName: 'Microsoft Hemant' },
        'ta': { lang: 'ta-IN', voiceName: 'Microsoft Valluvar' },
        'te': { lang: 'te-IN', voiceName: 'Microsoft Chitra' },
        'kn': { lang: 'kn-IN', voiceName: 'Microsoft Gagan' }
      }
      
      const config = langConfig[ttsLang as keyof typeof langConfig] || langConfig.en
      
      const setVoiceAndSpeak = () => {
        const voices = speechSynthesis.getVoices()
        
        // Enhanced voice selection for regional languages
        let selectedVoice = voices.find(voice => {
          const voiceLang = voice.lang.toLowerCase()
          const targetLang = config.lang.toLowerCase()
          
          // Exact match
          if (voiceLang === targetLang) return true
          
          // Language code match (hi-IN matches hi)
          if (voiceLang.startsWith(targetLang.split('-')[0])) return true
          
          // Regional match for Indian languages
          if (ttsLang !== 'en' && voiceLang.includes('in')) return true
          
          return false
        })
        
        // Fallback to any available voice for the language
        if (!selectedVoice && ttsLang !== 'en') {
          selectedVoice = voices.find(voice => 
            voice.lang.toLowerCase().startsWith(ttsLang)
          )
        }
        
        if (selectedVoice) {
          utterance.voice = selectedVoice
          console.log(`Using voice: ${selectedVoice.name} (${selectedVoice.lang})`)
        }
        
        utterance.lang = config.lang
        utterance.rate = 0.8
        utterance.pitch = 1
        utterance.volume = 1
        
        utterance.onstart = () => {
          const langNames = {
            'en': 'English',
            'hi': 'Hindi',
            'ta': 'Tamil', 
            'te': 'Telugu',
            'kn': 'Kannada'
          }
          toast.success(`Playing in ${langNames[ttsLang as keyof typeof langNames] || 'English'}`)
        }
        
        utterance.onend = () => setIsPlaying(false)
        utterance.onerror = (error) => {
          console.error('TTS Error:', error)
          setIsPlaying(false)
          toast.error('Audio playback failed')
        }
        
        speechSynthesis.speak(utterance)
      }

      if (speechSynthesis.getVoices().length > 0) {
        setVoiceAndSpeak()
      } else {
        speechSynthesis.onvoiceschanged = () => {
          setVoiceAndSpeak()
          speechSynthesis.onvoiceschanged = null
        }
      }

    } catch (error) {
      console.error('TTS error:', error)
      setIsPlaying(false)
      toast.error('Audio playback not supported')
    }
  }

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

  const getAnalysisColor = (analysisType: string) => {
    switch (analysisType) {
      case 'document_analysis':
        return 'blue'
      case 'criminal_case_analysis':
        return 'red'
      case 'document_generation':
        return 'green'
      default:
        return 'gray'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'critical':
        return AlertTriangle
      case 'high':
        return AlertCircle
      case 'medium':
        return Info
      default:
        return Info
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading detailed summary...</p>
        </div>
      </div>
    )
  }

  if (!document) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-gray-600">Summary not found</p>
          <Link to="/" className="text-blue-600 hover:text-blue-700 mt-2 inline-block">
            Return to Home
          </Link>
        </div>
      </div>
    )
  }

  const AnalysisIcon = getAnalysisIcon(document.analysisType)
  const color = getAnalysisColor(document.analysisType)

  const tabs = [
    { id: 'summary', label: 'Summary', icon: FileText },
    { id: 'glossary', label: 'Legal Glossary', icon: BookOpen },
    { id: 'keypoints', label: 'Key Points', icon: Tag },
    { id: 'dates', label: 'Important Dates', icon: Calendar },
    ...(document.ipcSections?.length > 0 ? [{ id: 'ipc', label: 'IPC Sections', icon: Scale }] : [])
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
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
                <div className="flex items-center space-x-2">
                  <h1 className="text-xl font-bold text-gray-900">
                    {document.analysisResults?.summaryType === 'detailed_simple_instant' ? 'Instant Detailed Summary' : 'Summary'}
                  </h1>
                  {document.analysisResults?.summaryType === 'detailed_simple_instant' && (
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">⚡ 0.8s</span>
                  )}
                </div>
                <p className="text-sm text-gray-600">{document.originalFileName}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => speakText(document.summary)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  isPlaying 
                    ? 'bg-purple-100 text-purple-600' 
                    : 'bg-purple-50 text-purple-700 hover:bg-purple-100'
                }`}
                title="Listen to summary"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                <span className="text-sm font-medium">Listen</span>
              </button>
              {document.analysisType === 'document_generation' && document.analysisResults?.generatedContent && (
                <button
                  onClick={() => setShowEditor(true)}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-50 text-green-700 hover:bg-green-100 rounded-lg transition-colors"
                  title="Edit document"
                >
                  <Edit3 className="w-4 h-4" />
                  <span className="text-sm font-medium">Edit</span>
                </button>
              )}
              <button
                onClick={() => toast.success('Download feature coming soon!')}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Download className="w-5 h-5 text-gray-600" />
              </button>
              <button
                onClick={() => toast.success('Share feature coming soon!')}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Share2 className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-lg p-6 sticky top-8"
            >
              {/* Document Info */}
              <div className="mb-6">
                <div className={`bg-${color}-100 rounded-xl p-4 mb-4`}>
                  <AnalysisIcon className={`w-8 h-8 text-${color}-600 mb-2`} />
                  <h3 className="font-semibold text-gray-900 capitalize">
                    {document.analysisType.replace('_', ' ')}
                  </h3>
                  <p className={`text-sm text-${color}-600 capitalize`}>
                    {document.documentType.replace('_', ' ')}
                  </p>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">
                      {new Date(document.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-gray-600">
                      {document.analysisResults?.summaryType === 'detailed_simple_instant' ? 'Instant Summary Ready' : 'Summary Ready'}
                    </span>
                  </div>
                  {document.analysisResults?.processingTime && (
                    <div className="flex items-center space-x-2">
                      <Zap className="w-4 h-4 text-green-500" />
                      <span className="text-gray-600">
                        {document.analysisResults.processingTime}
                      </span>
                    </div>
                  )}
                  {document.analysisResults?.glossaryTerms && (
                    <div className="flex items-center space-x-2">
                      <BookOpen className="w-4 h-4 text-blue-500" />
                      <span className="text-gray-600">
                        {document.analysisResults.glossaryTerms} legal terms explained
                      </span>
                    </div>
                  )}
                  {document.analysisResults?.confidence && (
                    <div className="flex items-center space-x-2">
                      <div className={`w-4 h-4 rounded-full bg-${color}-500`}></div>
                      <span className="text-gray-600">
                        {Math.round(document.analysisResults.confidence * 100)}% Accuracy
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                      activeTab === tab.id
                        ? `bg-${color}-100 text-${color}-700`
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{tab.label}</span>
                    {tab.id === 'glossary' && document.glossary?.length > 0 && (
                      <span className="bg-blue-100 text-blue-600 text-xs px-1.5 py-0.5 rounded-full">
                        {document.glossary.length}
                      </span>
                    )}
                  </button>
                ))}
              </nav>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              {/* Summary Tab */}
              {activeTab === 'summary' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {document.analysisResults?.summaryType === 'detailed_simple_instant' ? 'Instant Detailed Summary in Simple Language' : 'Summary'}
                    </h2>
                    <button
                      onClick={() => speakText(document.summary)}
                      className="flex items-center space-x-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-lg hover:bg-purple-200 transition-colors"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      <span className="text-sm">Listen</span>
                    </button>
                  </div>
                  
                  {document.analysisType === 'document_generation' && document.analysisResults?.generatedContent ? (
                    <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-green-900">Generated Document</h3>
                        <button
                          onClick={() => setShowEditor(true)}
                          className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <Edit3 className="w-4 h-4" />
                          <span className="text-sm">Edit Document</span>
                        </button>
                      </div>
                      <div 
                        className="text-green-800 leading-relaxed prose prose-green max-w-none"
                        dangerouslySetInnerHTML={{ __html: document.analysisResults.generatedContent }}
                      />
                    </div>
                  ) : (
                    <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                      <h3 className="font-semibold text-blue-900 mb-3">
                        {document.analysisResults?.summaryType === 'detailed_simple_instant' ? 'Easy-to-Understand Detailed Explanation' : 'Key Summary'}
                      </h3>
                      <div className="text-blue-800 leading-relaxed text-lg whitespace-pre-line">
                        {document.summary}
                      </div>
                      <button
                        onClick={() => copyToClipboard(document.summary)}
                        className="mt-4 flex items-center space-x-2 text-blue-600 hover:text-blue-700"
                      >
                        <Copy className="w-4 h-4" />
                        <span className="text-sm">Copy Summary</span>
                      </button>
                    </div>
                  )}

                  {document.analysisResults?.caseClassification && (
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Case Type</h3>
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <p className="text-red-800 font-medium">
                          {document.analysisResults.caseClassification}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Legal Glossary Tab */}
              {activeTab === 'glossary' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Legal Glossary</h2>
                    <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                      {document.glossary?.length || 0} terms explained
                    </span>
                  </div>
                  
                  {document.glossary && document.glossary.length > 0 ? (
                    <div className="space-y-4">
                      {document.glossary.map((glossaryItem: any, index: number) => (
                        <div key={index} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center space-x-3">
                              <div className="bg-blue-100 rounded-lg p-2">
                                <BookOpen className="w-5 h-5 text-blue-600" />
                              </div>
                              <h3 className="text-lg font-semibold text-gray-900">
                                {glossaryItem.term}
                              </h3>
                            </div>
                            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                              {glossaryItem.category}
                            </span>
                          </div>
                          
                          <p className="text-gray-700 mb-3 leading-relaxed">
                            {glossaryItem.definition}
                          </p>
                          
                          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                            <div className="flex items-start space-x-2">
                              <HelpCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                              <div>
                                <p className="text-sm font-medium text-green-800 mb-1">Example:</p>
                                <p className="text-sm text-green-700">{glossaryItem.example}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">No legal terms glossary available</p>
                    </div>
                  )}
                </div>
              )}

              {/* Key Points Tab */}
              {activeTab === 'keypoints' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Points</h2>
                  {document.keyPoints && document.keyPoints.length > 0 ? (
                    <div className="space-y-4">
                      {document.keyPoints.slice(0, 6).map((point: any, index: number) => {
                        const PriorityIcon = getPriorityIcon(point.priority)
                        return (
                          <div key={index} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center space-x-3">
                                <div className={`p-2 rounded-lg ${getPriorityColor(point.priority)}`}>
                                  <PriorityIcon className="w-4 h-4" />
                                </div>
                                <div>
                                  <h3 className="font-semibold text-gray-900 capitalize">
                                    {point.type.replace('_', ' ')}
                                  </h3>
                                  <span className={`text-xs px-2 py-1 rounded-full border ${getPriorityColor(point.priority)}`}>
                                    {point.priority}
                                  </span>
                                </div>
                              </div>
                              {point.amount && (
                                <div className="text-right">
                                  <div className="flex items-center text-green-600">
                                    <DollarSign className="w-4 h-4 mr-1" />
                                    <span className="font-semibold">{point.amount}</span>
                                  </div>
                                </div>
                              )}
                            </div>
                            
                            <p className="text-gray-700 mb-2">{point.description}</p>
                            
                            {point.date && (
                              <div className="flex items-center space-x-2 text-sm">
                                <Calendar className="w-4 h-4 text-blue-500" />
                                <span className="text-gray-600">
                                  {new Date(point.date).toLocaleDateString('en-IN', {
                                    day: 'numeric',
                                    month: 'short',
                                    year: 'numeric'
                                  })}
                                </span>
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Tag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">No specific key points extracted</p>
                    </div>
                  )}
                </div>
              )}

              {/* Important Dates Tab */}
              {activeTab === 'dates' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Important Dates</h2>
                  <div className="space-y-4">
                    {document.importantDates?.slice(0, 5).map((dateItem: any, index: number) => (
                      <div key={index} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-start space-x-4">
                          <div className={`bg-${color}-100 rounded-lg p-2`}>
                            <Calendar className={`w-5 h-5 text-${color}-600`} />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 capitalize">
                              {dateItem.type.replace('_', ' ')}
                            </h3>
                            <p className="text-gray-600 text-sm mb-2">{dateItem.description}</p>
                            <p className={`text-${color}-600 font-medium`}>
                              {new Date(dateItem.date).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric'
                              })}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* IPC Sections Tab */}
              {activeTab === 'ipc' && document.ipcSections?.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">IPC Sections (Laws)</h2>
                  <div className="space-y-4">
                    {document.ipcSections.slice(0, 5).map((section: string, index: number) => (
                      <div key={index} className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-start space-x-4">
                          <div className="bg-red-100 rounded-lg p-2">
                            <Scale className="w-5 h-5 text-red-600" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-red-900">{section}</h3>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* Document Editor Modal */}
      {showEditor && document.analysisType === 'document_generation' && document.analysisResults?.generatedContent && (
        <DocumentEditor
          initialContent={document.analysisResults.generatedContent}
          documentTitle={document.analysisResults.templateType || document.originalFileName}
          documentType={document.documentType}
          onSave={async (editedContent: string) => {
            try {
              const updatedDocument = {
                ...document,
                analysisResults: {
                  ...document.analysisResults,
                  generatedContent: editedContent,
                  lastEdited: new Date().toISOString()
                },
                updatedAt: new Date().toISOString()
              }
              
              await lumi.entities.documents.update(document._id, updatedDocument)
              setDocument(updatedDocument)
              toast.success('Document updated successfully!')
            } catch (error) {
              console.error('Failed to update document:', error)
              throw error
            }
          }}
          onClose={() => setShowEditor(false)}
        />
      )}
    </div>
  )
}

export default AnalysisResults
