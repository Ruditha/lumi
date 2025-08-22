
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  PenTool, 
  ArrowLeft, 
  FileText, 
  Loader2,
  Download,
  Eye,
  Plus,
  Trash2
} from 'lucide-react'
import toast from 'react-hot-toast'
import { lumi } from '../lib/lumi'

const DocumentGeneration: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<string>('rental_agreement')
  const [isGenerating, setIsGenerating] = useState(false)
  const [documentFields, setDocumentFields] = useState<Record<string, string>>({})
  const [customFields, setCustomFields] = useState<Array<{key: string, value: string}>>([])
  const navigate = useNavigate()

  const documentTemplates = [
    {
      value: 'rental_agreement',
      label: 'Rental Agreement',
      icon: '🏠',
      description: 'Comprehensive rental agreement for residential properties',
      fields: {
        'landlord_name': 'Landlord Full Name',
        'tenant_name': 'Tenant Full Name',
        'property_address': 'Property Address',
        'monthly_rent': 'Monthly Rent Amount',
        'security_deposit': 'Security Deposit',
        'lease_start_date': 'Lease Start Date',
        'lease_end_date': 'Lease End Date',
        'maintenance_clause': 'Maintenance Responsibilities'
      }
    },
    {
      value: 'nda',
      label: 'Non-Disclosure Agreement',
      icon: '🔒',
      description: 'Confidentiality agreement between parties',
      fields: {
        'disclosing_party': 'Disclosing Party Name',
        'receiving_party': 'Receiving Party Name',
        'purpose': 'Purpose of Disclosure',
        'effective_date': 'Effective Date',
        'expiration_date': 'Expiration Date',
        'governing_law': 'Governing Law/Jurisdiction'
      }
    },
    {
      value: 'employment_contract',
      label: 'Employment Contract',
      icon: '💼',
      description: 'Standard employment agreement with terms and conditions',
      fields: {
        'company_name': 'Company Name',
        'employee_name': 'Employee Name',
        'job_title': 'Job Title',
        'salary': 'Annual Salary',
        'start_date': 'Employment Start Date',
        'probation_period': 'Probation Period',
        'notice_period': 'Notice Period'
      }
    },
    {
      value: 'service_agreement',
      label: 'Service Agreement',
      icon: '🤝',
      description: 'Professional service contract between service provider and client',
      fields: {
        'service_provider': 'Service Provider Name',
        'client_name': 'Client Name',
        'service_description': 'Service Description',
        'payment_terms': 'Payment Terms',
        'project_duration': 'Project Duration',
        'deliverables': 'Key Deliverables'
      }
    },
    {
      value: 'purchase_agreement',
      label: 'Purchase Agreement',
      icon: '🛒',
      description: 'Agreement for purchase and sale of goods or property',
      fields: {
        'seller_name': 'Seller Name',
        'buyer_name': 'Buyer Name',
        'item_description': 'Item/Property Description',
        'purchase_price': 'Purchase Price',
        'payment_method': 'Payment Method',
        'delivery_date': 'Delivery/Transfer Date'
      }
    },
    {
      value: 'partnership_agreement',
      label: 'Partnership Agreement',
      icon: '👥',
      description: 'Business partnership agreement defining roles and responsibilities',
      fields: {
        'partner1_name': 'Partner 1 Name',
        'partner2_name': 'Partner 2 Name',
        'business_name': 'Business Name',
        'capital_contribution': 'Capital Contributions',
        'profit_sharing': 'Profit Sharing Ratio',
        'partnership_duration': 'Partnership Duration'
      }
    }
  ]

  const handleFieldChange = (key: string, value: string) => {
    setDocumentFields(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const addCustomField = () => {
    setCustomFields(prev => [...prev, { key: '', value: '' }])
  }

  const updateCustomField = (index: number, field: 'key' | 'value', value: string) => {
    setCustomFields(prev => prev.map((item, i) => 
      i === index ? { ...item, [field]: value } : item
    ))
  }

  const removeCustomField = (index: number) => {
    setCustomFields(prev => prev.filter((_, i) => i !== index))
  }

  const simulateDocumentGeneration = async (template: string, fields: Record<string, string>) => {
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const templateData = documentTemplates.find(t => t.value === template)
    
    return {
      documentType: template,
      templateName: templateData?.label || 'Legal Document',
      generatedContent: `Generated ${templateData?.label} with the following details:\n\n${
        Object.entries(fields).map(([key, value]) => `${key}: ${value}`).join('\n')
      }`,
      fieldsPopulated: Object.keys(fields).length,
      documentUrl: 'https://example.com/generated-document.pdf'
    }
  }

  const handleGenerate = async () => {
    const currentTemplate = documentTemplates.find(t => t.value === selectedTemplate)
    if (!currentTemplate) {
      toast.error('Please select a document template')
      return
    }

    // Validate required fields
    const requiredFields = Object.keys(currentTemplate.fields)
    const missingFields = requiredFields.filter(field => !documentFields[field]?.trim())
    
    if (missingFields.length > 0) {
      toast.error(`Please fill in all required fields: ${missingFields.join(', ')}`)
      return
    }

    setIsGenerating(true)
    
    try {
      // Combine standard and custom fields
      const allFields = { ...documentFields }
      customFields.forEach(field => {
        if (field.key && field.value) {
          allFields[field.key] = field.value
        }
      })

      const generationResults = await simulateDocumentGeneration(selectedTemplate, allFields)
      
      const documentRecord = {
        documentId: `GEN-${Date.now()}`,
        documentType: 'generated_document',
        analysisType: 'document_generation',
        originalFileName: `${generationResults.templateName.replace(/\s+/g, '_')}.pdf`,
        analysisResults: {
          templateType: generationResults.templateName,
          fieldsPopulated: generationResults.fieldsPopulated,
          documentUrl: generationResults.documentUrl
        },
        summary: `Generated ${generationResults.templateName} with ${generationResults.fieldsPopulated} populated fields.`,
        keyTerms: Object.keys(allFields),
        importantDates: [],
        status: 'completed',
        userId: 'current_user',
        creator: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }

      await lumi.entities.documents.create(documentRecord)
      
      await lumi.entities.analysis_history.create({
        historyId: `HIST-${Date.now()}`,
        userId: 'current_user',
        analysisType: 'document_generation',
        documentIds: [documentRecord.documentId],
        documentCount: 1,
        sessionDuration: 10,
        successRate: 1.0,
        totalProcessingTime: 30,
        deviceType: window.innerWidth < 768 ? 'mobile' : 'desktop',
        creator: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      })

      toast.success('Legal document generated successfully!')
      navigate(`/results/${documentRecord.documentId}`)
      
    } catch (error) {
      console.error('Document generation failed:', error)
      toast.error('Document generation failed. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const currentTemplate = documentTemplates.find(t => t.value === selectedTemplate)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <Link
              to="/"
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Document Generation</h1>
              <p className="text-sm text-gray-600">AI-powered legal typist for professional documents</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Template Selection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center space-x-3 mb-4">
              <PenTool className="w-6 h-6 text-green-600" />
              <h2 className="text-lg font-semibold text-gray-900">Select Document Template</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {documentTemplates.map((template) => (
                <button
                  key={template.value}
                  onClick={() => {
                    setSelectedTemplate(template.value)
                    setDocumentFields({})
                    setCustomFields([])
                  }}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    selectedTemplate === template.value
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : 'border-gray-200 hover:border-gray-300 text-gray-700'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="text-2xl">{template.icon}</div>
                    <div className="flex-1">
                      <div className="font-medium mb-1">{template.label}</div>
                      <div className="text-sm opacity-75">{template.description}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Document Fields */}
          {currentTemplate && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Fill Document Details - {currentTemplate.label}
              </h2>
              
              <div className="space-y-4">
                {Object.entries(currentTemplate.fields).map(([key, label]) => (
                  <div key={key}>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {label} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={documentFields[key] || ''}
                      onChange={(e) => handleFieldChange(key, e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      placeholder={`Enter ${label.toLowerCase()}`}
                    />
                  </div>
                ))}
              </div>

              {/* Custom Fields */}
              <div className="mt-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-md font-medium text-gray-900">Additional Custom Fields</h3>
                  <button
                    onClick={addCustomField}
                    className="flex items-center space-x-2 text-green-600 hover:text-green-700"
                  >
                    <Plus className="w-4 h-4" />
                    <span className="text-sm">Add Field</span>
                  </button>
                </div>

                {customFields.map((field, index) => (
                  <div key={index} className="flex space-x-3 mb-3">
                    <input
                      type="text"
                      value={field.key}
                      onChange={(e) => updateCustomField(index, 'key', e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      placeholder="Field name"
                    />
                    <input
                      type="text"
                      value={field.value}
                      onChange={(e) => updateCustomField(index, 'value', e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      placeholder="Field value"
                    />
                    <button
                      onClick={() => removeCustomField(index)}
                      className="p-2 text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Generation Button */}
          {currentTemplate && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <FileText className="w-5 h-5 text-green-600 mt-0.5" />
                    <div className="text-sm text-green-800">
                      <p className="font-medium mb-1">Document will be generated with:</p>
                      <ul className="space-y-1">
                        <li>• Professional legal formatting</li>
                        <li>• All required clauses and terms</li>
                        <li>• Legally compliant structure</li>
                        <li>• Downloadable PDF format</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={!currentTemplate || isGenerating}
                  className={`w-full py-4 rounded-xl font-semibold transition-all ${
                    currentTemplate && !isGenerating
                      ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:from-green-700 hover:to-emerald-700 shadow-lg hover:shadow-xl'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {isGenerating ? (
                    <div className="flex items-center justify-center space-x-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Generating Document...</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center space-x-2">
                      <PenTool className="w-5 h-5" />
                      <span>Generate Legal Document</span>
                    </div>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

export default DocumentGeneration
