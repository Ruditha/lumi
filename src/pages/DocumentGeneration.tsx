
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
  Trash2,
  Edit3
} from 'lucide-react'
import toast from 'react-hot-toast'
import { lumi } from '../lib/lumi'
import DocumentEditor from '../components/DocumentEditor'

const DocumentGeneration: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<string>('rental_agreement')
  const [isGenerating, setIsGenerating] = useState(false)
  const [documentFields, setDocumentFields] = useState<Record<string, string>>({})
  const [customFields, setCustomFields] = useState<Array<{key: string, value: string}>>([])
  const [generatedDocument, setGeneratedDocument] = useState<any>(null)
  const [showEditor, setShowEditor] = useState(false)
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
    
    // Generate comprehensive document content based on template
    const generateDocumentContent = (template: string, fields: Record<string, string>) => {
      const templateContents = {
        rental_agreement: `
          <h1>RENTAL AGREEMENT</h1>
          
          <p>This Rental Agreement is made on <strong>${new Date().toLocaleDateString()}</strong> between:</p>
          
          <p><strong>LANDLORD:</strong> ${fields.landlord_name || '[Landlord Name]'}<br>
          <strong>TENANT:</strong> ${fields.tenant_name || '[Tenant Name]'}</p>
          
          <h2>PROPERTY DETAILS</h2>
          <p><strong>Property Address:</strong> ${fields.property_address || '[Property Address]'}</p>
          
          <h2>RENTAL TERMS</h2>
          <p><strong>Monthly Rent:</strong> ₹${fields.monthly_rent || '[Amount]'}<br>
          <strong>Security Deposit:</strong> ₹${fields.security_deposit || '[Amount]'}<br>
          <strong>Lease Period:</strong> From ${fields.lease_start_date || '[Start Date]'} to ${fields.lease_end_date || '[End Date]'}</p>
          
          <h2>TERMS AND CONDITIONS</h2>
          <p>1. The tenant agrees to pay rent on or before the 5th of each month.</p>
          <p>2. The security deposit will be refunded upon termination, subject to deductions for damages.</p>
          <p>3. ${fields.maintenance_clause || 'Maintenance responsibilities as per mutual agreement.'}</p>
          <p>4. No subletting without written consent from the landlord.</p>
          <p>5. Either party may terminate this agreement with 30 days written notice.</p>
          
          <h2>SIGNATURES</h2>
          <p><strong>Landlord:</strong> _____________________<br>
          ${fields.landlord_name || '[Landlord Name]'}</p>
          
          <p><strong>Tenant:</strong> _____________________<br>
          ${fields.tenant_name || '[Tenant Name]'}</p>
          
          <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
        `,
        
        nda: `
          <h1>NON-DISCLOSURE AGREEMENT</h1>
          
          <p>This Non-Disclosure Agreement ("Agreement") is entered into on <strong>${new Date().toLocaleDateString()}</strong> between:</p>
          
          <p><strong>DISCLOSING PARTY:</strong> ${fields.disclosing_party || '[Disclosing Party]'}<br>
          <strong>RECEIVING PARTY:</strong> ${fields.receiving_party || '[Receiving Party]'}</p>
          
          <h2>PURPOSE</h2>
          <p><strong>Purpose of Disclosure:</strong> ${fields.purpose || '[Purpose of disclosure]'}</p>
          
          <h2>CONFIDENTIAL INFORMATION</h2>
          <p>For purposes of this Agreement, "Confidential Information" includes all information disclosed by the Disclosing Party, whether orally, in writing, or in any other form, including but not limited to:</p>
          <p>• Technical data, trade secrets, know-how, research, product plans</p>
          <p>• Business information, customer lists, financial information</p>
          <p>• Any other proprietary information marked as confidential</p>
          
          <h2>OBLIGATIONS</h2>
          <p>The Receiving Party agrees to:</p>
          <p>1. Hold all Confidential Information in strict confidence</p>
          <p>2. Not disclose Confidential Information to any third parties</p>
          <p>3. Use Confidential Information solely for the stated purpose</p>
          <p>4. Return or destroy all Confidential Information upon request</p>
          
          <h2>TERM</h2>
          <p><strong>Effective Date:</strong> ${fields.effective_date || '[Effective Date]'}<br>
          <strong>Expiration Date:</strong> ${fields.expiration_date || '[Expiration Date]'}</p>
          
          <h2>GOVERNING LAW</h2>
          <p>This Agreement shall be governed by the laws of ${fields.governing_law || '[Jurisdiction]'}.</p>
          
          <h2>SIGNATURES</h2>
          <p><strong>Disclosing Party:</strong> _____________________<br>
          ${fields.disclosing_party || '[Disclosing Party]'}</p>
          
          <p><strong>Receiving Party:</strong> _____________________<br>
          ${fields.receiving_party || '[Receiving Party]'}</p>
          
          <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
        `,
        
        employment_contract: `
          <h1>EMPLOYMENT CONTRACT</h1>
          
          <p>This Employment Contract is made on <strong>${new Date().toLocaleDateString()}</strong> between:</p>
          
          <p><strong>EMPLOYER:</strong> ${fields.company_name || '[Company Name]'}<br>
          <strong>EMPLOYEE:</strong> ${fields.employee_name || '[Employee Name]'}</p>
          
          <h2>POSITION DETAILS</h2>
          <p><strong>Job Title:</strong> ${fields.job_title || '[Job Title]'}<br>
          <strong>Annual Salary:</strong> ₹${fields.salary || '[Salary Amount]'}<br>
          <strong>Start Date:</strong> ${fields.start_date || '[Start Date]'}</p>
          
          <h2>EMPLOYMENT TERMS</h2>
          <p><strong>Probation Period:</strong> ${fields.probation_period || '[Probation Period]'}<br>
          <strong>Notice Period:</strong> ${fields.notice_period || '[Notice Period]'}</p>
          
          <h2>DUTIES AND RESPONSIBILITIES</h2>
          <p>The Employee agrees to:</p>
          <p>1. Perform duties diligently and to the best of their ability</p>
          <p>2. Maintain confidentiality of company information</p>
          <p>3. Comply with company policies and procedures</p>
          <p>4. Work standard business hours as required</p>
          
          <h2>BENEFITS</h2>
          <p>• Health insurance coverage</p>
          <p>• Paid time off as per company policy</p>
          <p>• Professional development opportunities</p>
          
          <h2>TERMINATION</h2>
          <p>Either party may terminate this contract with appropriate notice as specified above.</p>
          
          <h2>SIGNATURES</h2>
          <p><strong>Employer:</strong> _____________________<br>
          ${fields.company_name || '[Company Name]'}</p>
          
          <p><strong>Employee:</strong> _____________________<br>
          ${fields.employee_name || '[Employee Name]'}</p>
          
          <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
        `
      }
      
      return templateContents[template as keyof typeof templateContents] || `
        <h1>${templateData?.label.toUpperCase() || 'LEGAL DOCUMENT'}</h1>
        <p>This document was generated on ${new Date().toLocaleDateString()}</p>
        ${Object.entries(fields).map(([key, value]) => `<p><strong>${key.replace(/_/g, ' ').toUpperCase()}:</strong> ${value}</p>`).join('')}
      `
    }
    
    return {
      documentType: template,
      templateName: templateData?.label || 'Legal Document',
      generatedContent: generateDocumentContent(template, fields),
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
          documentUrl: generationResults.documentUrl,
          generatedContent: generationResults.generatedContent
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

      // Store generated document for editing
      setGeneratedDocument({
        ...documentRecord,
        content: generationResults.generatedContent
      })

      toast.success('Legal document generated successfully!')
      
      // Show option to edit or view results
      setTimeout(() => {
        if (confirm('Document generated! Would you like to edit it now?')) {
          setShowEditor(true)
        } else {
          navigate(`/results/${documentRecord.documentId}`)
        }
      }, 1000)
      
    } catch (error) {
      console.error('Document generation failed:', error)
      toast.error('Document generation failed. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSaveDocument = async (content: string) => {
    if (!generatedDocument) return
    
    try {
      // Update the document with edited content
      const updatedDocument = {
        ...generatedDocument,
        analysisResults: {
          ...generatedDocument.analysisResults,
          generatedContent: content,
          lastEdited: new Date().toISOString()
        },
        updatedAt: new Date().toISOString()
      }
      
      await lumi.entities.documents.update(generatedDocument._id, updatedDocument)
      setGeneratedDocument(updatedDocument)
      
      toast.success('Document saved successfully!')
    } catch (error) {
      console.error('Failed to save document:', error)
      throw error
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
                    <Edit3 className="w-5 h-5" />
                    <span>Generate & Edit Document</span>
                  <button
                    onClick={() => setShowEditor(true)}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
    
    {/* Document Editor Modal */}
    {showEditor && generatedDocument && (
      <DocumentEditor
        initialContent={generatedDocument.content}
        documentTitle={generatedDocument.analysisResults.templateType}
        documentType={generatedDocument.documentType}
        onSave={handleSaveDocument}
        onClose={handleCloseEditor}
      />
    )}
    </>
  )
}

export default DocumentGeneration
