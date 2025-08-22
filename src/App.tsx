
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import HomePage from './pages/HomePage'
import DocumentAnalysis from './pages/DocumentAnalysis'
import CriminalCaseAnalysis from './pages/CriminalCaseAnalysis'
import DocumentGeneration from './pages/DocumentGeneration'
import AnalysisResults from './pages/AnalysisResults'
import History from './pages/History'

function App() {
  return (
    <>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 5000,
          style: { 
            background: '#1f2937', 
            color: '#fff',
            fontSize: '14px',
            borderRadius: '12px',
            padding: '12px 16px'
          },
          success: { 
            style: { background: '#059669' },
            iconTheme: { primary: '#fff', secondary: '#059669' }
          },
          error: { 
            style: { background: '#dc2626' },
            iconTheme: { primary: '#fff', secondary: '#dc2626' }
          }
        }}
      />
      
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/document-analysis" element={<DocumentAnalysis />} />
            <Route path="/criminal-case-analysis" element={<CriminalCaseAnalysis />} />
            <Route path="/document-generation" element={<DocumentGeneration />} />
            <Route path="/results/:documentId" element={<AnalysisResults />} />
            <Route path="/history" element={<History />} />
          </Routes>
        </div>
      </Router>
    </>
  )
}

export default App
