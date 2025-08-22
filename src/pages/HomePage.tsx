
import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  FileText, 
  Shield, 
  PenTool, 
  Sparkles, 
  ArrowRight, 
  Scale, 
  Clock, 
  Users,
  Zap,
  Brain,
  Target,
  Award,
  TrendingUp,
  CheckCircle
} from 'lucide-react'

const HomePage: React.FC = () => {
  const features = [
    {
      id: 'document-analysis',
      title: 'Smart Document Analysis',
      description: 'Extract detailed key points, deadlines, and financial terms with AI-powered analysis. Get summaries in Tamil, Telugu, Kannada, and Hindi.',
      icon: FileText,
      color: 'from-blue-500 to-cyan-500',
      link: '/document-analysis',
      benefits: ['Instant key point extraction', 'Multi-language TTS summaries', 'Critical deadline alerts', 'Financial term analysis'],
      speed: '< 3 seconds',
      accuracy: '95%'
    },
    {
      id: 'criminal-case',
      title: '⚡ Fast Criminal Case Analysis',
      description: '3x faster analysis for FIRs and police reports with optimized processing, IPC mapping, and comprehensive case classification.',
      icon: Shield,
      color: 'from-red-500 to-pink-500',
      link: '/criminal-case-analysis',
      benefits: ['Lightning-fast processing', 'IPC section mapping', 'Evidence requirements', 'Procedural deadlines'],
      speed: '< 5 seconds',
      accuracy: '92%'
    },
    {
      id: 'document-generation',
      title: 'Professional Document Generator',
      description: 'Generate legally compliant documents from templates. Perfect for contracts, NDAs, agreements, and legal correspondence.',
      icon: PenTool,
      color: 'from-green-500 to-emerald-500',
      link: '/document-generation',
      benefits: ['Professional templates', 'Legal compliance', 'Custom field support', 'Instant PDF generation'],
      speed: '< 10 seconds',
      accuracy: '98%'
    }
  ]

  const stats = [
    { icon: FileText, label: 'Documents Analyzed', value: '25,000+', change: '+180%' },
    { icon: Zap, label: 'Average Processing', value: '< 4 sec', change: '3x faster' },
    { icon: Users, label: 'Legal Professionals', value: '1,200+', change: '+95%' },
    { icon: Target, label: 'Accuracy Rate', value: '96.5%', change: '+12%' }
  ]

  const improvements = [
    { icon: Brain, title: 'Advanced AI Models', description: 'Latest neural networks for legal document understanding' },
    { icon: Zap, title: 'Optimized Processing', description: '3x faster analysis with parallel computing architecture' },
    { icon: Scale, title: 'Legal Precision', description: 'Enhanced accuracy with specialized legal training data' },
    { icon: Award, title: 'Multi-language Support', description: 'TTS summaries in Tamil, Telugu, Kannada, and Hindi' }
  ]

  return (
    <div className="min-h-screen">
      {/* Enhanced Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl animate-pulse delay-500"></div>
        </div>
        
        <div className="relative px-4 py-16 sm:py-24 lg:py-32">
          <div className="max-w-7xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="flex justify-center">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-lg opacity-30 animate-pulse"></div>
                  <div className="relative bg-white/10 backdrop-blur-sm rounded-full p-6 border border-white/20">
                    <Scale className="w-16 h-16 text-white" />
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <div className="flex items-center space-x-1 bg-green-500/20 px-3 py-1 rounded-full border border-green-400/30">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-green-300 font-medium">3x Performance Boost</span>
                  </div>
                  <div className="flex items-center space-x-1 bg-blue-500/20 px-3 py-1 rounded-full border border-blue-400/30">
                    <Brain className="w-4 h-4 text-blue-400" />
                    <span className="text-sm text-blue-300 font-medium">Advanced AI</span>
                  </div>
                </div>
                
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                  Legal Smart
                  <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    {' '}Assistant
                  </span>
                  <span className="text-3xl sm:text-4xl lg:text-5xl block mt-2">
                    <span className="text-yellow-400">⚡</span> Perfected
                  </span>
                </h1>
                <p className="text-xl sm:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
                  Lightning-fast AI-powered legal document analysis with multi-language support, 
                  criminal case classification, and professional document generation
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 text-blue-200">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-yellow-400" />
                  <span className="text-sm font-medium">Advanced AI Technology</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-green-400" />
                  <span className="text-sm font-medium">3x Faster Processing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-purple-400" />
                  <span className="text-sm font-medium">Multi-language TTS</span>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                <Link
                  to="/document-analysis"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Start Smart Analysis
                </Link>
                <Link
                  to="/criminal-case-analysis"
                  className="bg-gradient-to-r from-red-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-red-700 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  ⚡ Fast Criminal Analysis
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Enhanced Stats Section */}
      <div className="py-16 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-purple-50/50"></div>
        <div className="relative max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Performance Excellence</h2>
            <p className="text-gray-600">Continuously improving with advanced AI technology</p>
          </motion.div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="flex justify-center mb-4">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full p-3 group-hover:scale-110 transition-transform">
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600 mb-1">{stat.label}</div>
                <div className="text-xs text-green-600 font-medium">{stat.change}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Enhanced Features Section */}
      <div className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 relative">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Three Powerful AI Features
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Perfected for speed, accuracy, and comprehensive legal analysis with multi-language support.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group"
              >
                <Link to={feature.link} className="block">
                  <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 h-full group-hover:-translate-y-2">
                    {/* Performance Badge */}
                    <div className="absolute top-4 right-4 z-10">
                      <div className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                        {feature.speed}
                      </div>
                    </div>
                    
                    {/* Gradient Background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                    
                    <div className="relative p-8">
                      {/* Icon and Arrow */}
                      <div className="flex items-center justify-between mb-6">
                        <div className={`bg-gradient-to-r ${feature.color} rounded-xl p-3 shadow-lg group-hover:scale-110 transition-transform`}>
                          <feature.icon className="w-8 h-8 text-white" />
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all duration-300" />
                      </div>

                      {/* Content */}
                      <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-gray-700 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {feature.description}
                      </p>

                      {/* Performance Metrics */}
                      <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
                        <div className="text-center">
                          <div className="text-sm font-semibold text-gray-900">{feature.speed}</div>
                          <div className="text-xs text-gray-500">Processing</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm font-semibold text-gray-900">{feature.accuracy}</div>
                          <div className="text-xs text-gray-500">Accuracy</div>
                        </div>
                      </div>

                      {/* Benefits */}
                      <div className="space-y-2">
                        {feature.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-center text-sm text-gray-500">
                            <CheckCircle className="w-3 h-3 text-green-500 mr-2 flex-shrink-0" />
                            {benefit}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Hover Effect */}
                    <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-100 transition-all duration-300`}></div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* New Improvements Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Latest Performance Improvements
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Continuous enhancements for faster, more accurate, and comprehensive legal analysis.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {improvements.map((improvement, index) => (
              <motion.div
                key={improvement.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full p-4 w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <improvement.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{improvement.title}</h3>
                <p className="text-sm text-gray-600">{improvement.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Enhanced CTA Section */}
      <div className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white/5 rounded-full blur-2xl"></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Ready to Experience Perfect Legal AI?
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Start with lightning-fast document analysis, criminal case classification, 
              and professional document generation with multi-language TTS support.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/document-analysis"
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Start Smart Analysis
              </Link>
              <Link
                to="/criminal-case-analysis"
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-all transform hover:-translate-y-1"
              >
                ⚡ Fast Criminal Analysis
              </Link>
              <Link
                to="/history"
                className="border-2 border-white/50 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition-all"
              >
                View History
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-blue-200 text-sm">
              <div className="flex items-center space-x-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span>3x Faster Processing</span>
              </div>
              <div className="flex items-center space-x-2">
                <Target className="w-4 h-4 text-green-400" />
                <span>96.5% Accuracy</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-purple-400" />
                <span>1,200+ Legal Professionals</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
