import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Card } from '@/components/ui/card.jsx'
import { Mic, MicOff, Camera, Palette, Shirt, Clock, Sparkles, Volume2 } from 'lucide-react'
import CameraAnalysis from './components/CameraAnalysis'
import VoiceGestureControl from './components/VoiceGestureControl'
import './App.css'

function App() {
  const [isListening, setIsListening] = useState(false)
  const [currentAnalysis, setCurrentAnalysis] = useState(null)
  const [eventType, setEventType] = useState('casual')
  const [suggestions, setSuggestions] = useState([])
  const [currentSuggestionIndex, setCurrentSuggestionIndex] = useState(0)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  // Simulação de dados de análise
  const mockAnalysis = {
    colors: ['#2563eb', '#dc2626', '#059669', '#7c3aed'],
    outfit: {
      top: 'Camisa social azul',
      bottom: 'Calça jeans escura',
      shoes: 'Sapato social preto'
    },
    harmony: 85,
    formality: 70
  }

  const mockSuggestions = {
    casual: [
      { item: 'Tênis branco', type: 'calçado', reason: 'Mais confortável para o dia a dia' },
      { item: 'Camiseta polo', type: 'superior', reason: 'Mantém elegância com mais casualidade' },
      { item: 'Relógio esportivo', type: 'acessório', reason: 'Complementa o estilo casual' }
    ],
    formal: [
      { item: 'Gravata azul marinho', type: 'acessório', reason: 'Adiciona formalidade ao look' },
      { item: 'Blazer cinza', type: 'superior', reason: 'Eleva o nível de formalidade' },
      { item: 'Sapato oxford', type: 'calçado', reason: 'Mais apropriado para eventos formais' }
    ],
    festa: [
      { item: 'Camisa estampada', type: 'superior', reason: 'Adiciona personalidade ao look' },
      { item: 'Acessórios dourados', type: 'acessório', reason: 'Brilho adequado para festas' },
      { item: 'Sapato social verniz', type: 'calçado', reason: 'Elegante para ocasiões especiais' }
    ]
  }

  const eventTypes = [
    { id: 'casual', label: 'Casual', icon: '👕' },
    { id: 'formal', label: 'Formal', icon: '👔' },
    { id: 'esportivo', label: 'Esportivo', icon: '👟' },
    { id: 'festa', label: 'Festa', icon: '🎉' }
  ]

  const startAnalysis = () => {
    setIsAnalyzing(true)
    setTimeout(() => {
      setCurrentAnalysis(mockAnalysis)
      setSuggestions(mockSuggestions[eventType] || mockSuggestions.casual)
      setIsAnalyzing(false)
    }, 2000)
  }

  const toggleListening = () => {
    setIsListening(!isListening)
  }

  const nextSuggestion = () => {
    setCurrentSuggestionIndex((prev) => 
      prev < suggestions.length - 1 ? prev + 1 : 0
    )
  }

  const acceptSuggestion = () => {
    // Simular aceitação da sugestão
    console.log('Sugestão aceita:', suggestions[currentSuggestionIndex])
  }

  const handleVoiceCommand = (command) => {
    console.log('Comando de voz recebido:', command)
    
    if (command.includes('analise') || command.includes('analisar')) {
      startAnalysis()
    } else if (command.includes('formal')) {
      setEventType('formal')
    } else if (command.includes('casual')) {
      setEventType('casual')
    } else if (command.includes('próxima') || command.includes('próximo')) {
      nextSuggestion()
    } else if (command.includes('aceitar')) {
      acceptSuggestion()
    }
  }

  const handleGestureDetected = (gesture) => {
    console.log('Gesto detectado:', gesture)
    
    switch (gesture.action) {
      case 'next':
        nextSuggestion()
        break
      case 'accept':
        acceptSuggestion()
        break
      case 'analyze':
        startAnalysis()
        break
      default:
        break
    }
  }

  const handleAnalysisComplete = () => {
    setCurrentAnalysis(mockAnalysis)
    setSuggestions(mockSuggestions[eventType] || mockSuggestions.casual)
    setIsAnalyzing(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Efeito de fundo holográfico */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/10 animate-pulse"></div>
      
      {/* Grid de pontos holográficos */}
      <div className="absolute inset-0 opacity-20">
        <div className="grid grid-cols-20 grid-rows-20 h-full w-full">
          {Array.from({ length: 400 }).map((_, i) => (
            <div key={i} className="border border-cyan-400/20 animate-pulse" style={{
              animationDelay: `${Math.random() * 2}s`
            }}></div>
          ))}
        </div>
      </div>

      {/* Interface principal */}
      <div className="relative z-10 flex h-screen">
        {/* Área do espelho (lado esquerdo) */}
        <div className="flex-1 flex items-center justify-center relative">
          <div className="w-96 h-[600px] bg-gradient-to-b from-slate-800/30 to-slate-900/30 rounded-3xl border border-cyan-400/30 backdrop-blur-md relative overflow-hidden">
            {/* Moldura do espelho */}
            <div className="absolute inset-0 rounded-3xl border-2 border-gradient-to-r from-cyan-400 to-purple-400 shadow-2xl shadow-cyan-400/20"></div>
            
            {/* Iluminação LED simulada */}
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-cyan-400/20 via-purple-400/20 to-cyan-400/20 blur-xl animate-pulse"></div>
            
            {/* Componente de análise da câmera */}
            <CameraAnalysis 
              isAnalyzing={isAnalyzing} 
              onAnalysisComplete={handleAnalysisComplete}
            />
          </div>
        </div>

        {/* Painel de interface (lado direito) */}
        <div className="w-96 p-6 space-y-6">
          {/* Controles principais */}
          <Card className="p-4 bg-slate-800/50 border-cyan-400/30 backdrop-blur-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                Espelho Futurista
              </h2>
              <Button
                onClick={toggleListening}
                variant={isListening ? "destructive" : "default"}
                size="sm"
                className="bg-cyan-600 hover:bg-cyan-700"
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </Button>
            </div>
            
            <div className="space-y-3">
              <Button 
                onClick={startAnalysis}
                disabled={isAnalyzing}
                className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700"
              >
                {isAnalyzing ? 'Analisando...' : 'Analisar Look'}
              </Button>
              

            </div>
          </Card>

          {/* Controle por Voz e Gestos */}
          <VoiceGestureControl 
            isListening={isListening}
            onVoiceCommand={handleVoiceCommand}
            onGestureDetected={handleGestureDetected}
          />

          {/* Seleção de evento */}
          <Card className="p-4 bg-slate-800/50 border-cyan-400/30 backdrop-blur-md">
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <Clock className="w-5 h-5 text-purple-400" />
              Tipo de Evento
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {eventTypes.map((type) => (
                <Button
                  key={type.id}
                  onClick={() => setEventType(type.id)}
                  variant={eventType === type.id ? "default" : "outline"}
                  className={`${
                    eventType === type.id 
                      ? 'bg-purple-600 hover:bg-purple-700 text-white' 
                      : 'border-purple-400/30 text-purple-300 hover:bg-purple-600/20'
                  }`}
                >
                  <span className="mr-2">{type.icon}</span>
                  {type.label}
                </Button>
              ))}
            </div>
          </Card>

          {/* Análise atual */}
          {currentAnalysis && (
            <Card className="p-4 bg-slate-800/50 border-cyan-400/30 backdrop-blur-md">
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <Palette className="w-5 h-5 text-green-400" />
                Análise do Look
              </h3>
              
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-300 mb-2">Harmonia das Cores</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-slate-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-green-400 to-cyan-400 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${currentAnalysis.harmony}%` }}
                      ></div>
                    </div>
                    <span className="text-cyan-400 text-sm font-semibold">{currentAnalysis.harmony}%</span>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-300 mb-2">Paleta de Cores</p>
                  <div className="flex gap-2">
                    {currentAnalysis.colors.map((color, index) => (
                      <div
                        key={index}
                        className="w-8 h-8 rounded-full border-2 border-white/20"
                        style={{ backgroundColor: color }}
                      ></div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-300 mb-2">Peças Identificadas</p>
                  <div className="space-y-1">
                    {Object.entries(currentAnalysis.outfit).map(([key, value]) => (
                      <Badge key={key} variant="secondary" className="bg-slate-700 text-gray-300">
                        {value}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Sugestões */}
          {suggestions.length > 0 && (
            <Card className="p-4 bg-slate-800/50 border-cyan-400/30 backdrop-blur-md">
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <Shirt className="w-5 h-5 text-yellow-400" />
                Sugestões
              </h3>
              
              {suggestions[currentSuggestionIndex] && (
                <div className="space-y-3">
                  <div className="p-3 bg-slate-700/50 rounded-lg border border-yellow-400/30">
                    <h4 className="font-semibold text-yellow-400 mb-1">
                      {suggestions[currentSuggestionIndex].item}
                    </h4>
                    <p className="text-sm text-gray-300 mb-2">
                      {suggestions[currentSuggestionIndex].reason}
                    </p>
                    <Badge variant="outline" className="border-yellow-400/50 text-yellow-400">
                      {suggestions[currentSuggestionIndex].type}
                    </Badge>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      onClick={acceptSuggestion}
                      className="flex-1 bg-green-600 hover:bg-green-700"
                    >
                      Aceitar
                    </Button>
                    <Button 
                      onClick={nextSuggestion}
                      variant="outline"
                      className="flex-1 border-cyan-400/30 text-cyan-300 hover:bg-cyan-600/20"
                    >
                      Próxima
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          )}
        </div>
      </div>

      {/* Indicadores de status */}
      <div className="absolute bottom-4 left-4 flex gap-2">
        <Badge className="bg-green-600/80 text-white">
          Sistema Ativo
        </Badge>
        <Badge className="bg-blue-600/80 text-white">
          Câmera: ON
        </Badge>
        {isListening && (
          <Badge className="bg-purple-600/80 text-white animate-pulse">
            Voz: Ativa
          </Badge>
        )}
      </div>
    </div>
  )
}

export default App
