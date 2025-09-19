import { useState, useEffect } from 'react'
import { Camera, Scan, User, Palette, Shirt } from 'lucide-react'

const CameraAnalysis = ({ isAnalyzing, onAnalysisComplete }) => {
  const [scanProgress, setScanProgress] = useState(0)
  const [detectedFeatures, setDetectedFeatures] = useState([])

  useEffect(() => {
    if (isAnalyzing) {
      setScanProgress(0)
      setDetectedFeatures([])
      
      const interval = setInterval(() => {
        setScanProgress(prev => {
          const newProgress = prev + 2
          
          // Simular detecção de características em diferentes estágios
          if (newProgress === 20) {
            setDetectedFeatures(prev => [...prev, 'Pessoa detectada'])
          } else if (newProgress === 40) {
            setDetectedFeatures(prev => [...prev, 'Analisando vestuário'])
          } else if (newProgress === 60) {
            setDetectedFeatures(prev => [...prev, 'Identificando cores'])
          } else if (newProgress === 80) {
            setDetectedFeatures(prev => [...prev, 'Calculando harmonia'])
          } else if (newProgress >= 100) {
            clearInterval(interval)
            setTimeout(() => {
              onAnalysisComplete()
            }, 500)
            return 100
          }
          
          return newProgress
        })
      }, 50)

      return () => clearInterval(interval)
    }
  }, [isAnalyzing, onAnalysisComplete])

  if (!isAnalyzing) {
    return (
      <div className="absolute inset-4 flex items-center justify-center">
        <div className="text-center text-cyan-300/60">
          <Camera className="w-16 h-16 mx-auto mb-4 animate-pulse" />
          <p className="text-sm">Área do Reflexo</p>
          <p className="text-xs mt-2">Posicione-se à frente do espelho</p>
        </div>
      </div>
    )
  }

  return (
    <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/20 to-purple-500/20">
      {/* Efeito de scanning */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse"
          style={{ 
            top: `${scanProgress}%`,
            transition: 'top 0.1s linear'
          }}
        />
        
        {/* Grid de análise */}
        <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 opacity-30">
          {Array.from({ length: 64 }).map((_, i) => (
            <div 
              key={i} 
              className="border border-cyan-400/20"
              style={{
                backgroundColor: scanProgress > (i * 1.5) ? 'rgba(6, 182, 212, 0.1)' : 'transparent',
                transition: 'background-color 0.2s ease'
              }}
            />
          ))}
        </div>
      </div>

      {/* Interface de análise */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
        <Scan className="w-12 h-12 mb-4 animate-spin text-cyan-400" />
        <p className="text-lg font-semibold mb-2">Analisando seu look...</p>
        
        {/* Barra de progresso */}
        <div className="w-64 bg-slate-700/50 rounded-full h-2 mb-4">
          <div 
            className="bg-gradient-to-r from-cyan-400 to-purple-400 h-2 rounded-full transition-all duration-100"
            style={{ width: `${scanProgress}%` }}
          />
        </div>
        
        <p className="text-sm text-cyan-300">{scanProgress}% completo</p>
        
        {/* Lista de características detectadas */}
        <div className="mt-4 space-y-1">
          {detectedFeatures.map((feature, index) => (
            <div key={index} className="flex items-center gap-2 text-sm text-green-400">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              {feature}
            </div>
          ))}
        </div>
      </div>

      {/* Pontos de referência simulados */}
      <div className="absolute inset-0">
        {scanProgress > 30 && (
          <>
            <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-yellow-400 rounded-full animate-ping" />
            <div className="absolute top-1/3 left-1/3 w-2 h-2 bg-green-400 rounded-full animate-ping" />
            <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-blue-400 rounded-full animate-ping" />
          </>
        )}
      </div>
    </div>
  )
}

export default CameraAnalysis
