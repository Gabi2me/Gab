import { useState, useEffect } from 'react'
import { Mic, Hand, Volume2, MessageSquare } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

const VoiceGestureControl = ({ isListening, onVoiceCommand, onGestureDetected }) => {
  const [currentCommand, setCurrentCommand] = useState('')
  const [gestureDetected, setGestureDetected] = useState(null)
  const [voiceLevel, setVoiceLevel] = useState(0)

  // Simular comandos de voz
  const voiceCommands = [
    'Espelho, analise meu look',
    'Sugira algo para evento formal',
    'Próxima sugestão',
    'Aceitar sugestão',
    'Mudar para casual',
    'Mostrar paleta de cores'
  ]

  // Simular gestos
  const gestures = [
    { name: 'Acenar direita', action: 'next' },
    { name: 'Acenar esquerda', action: 'previous' },
    { name: 'Polegar para cima', action: 'accept' },
    { name: 'Polegar para baixo', action: 'reject' },
    { name: 'Mão aberta', action: 'analyze' }
  ]

  useEffect(() => {
    if (isListening) {
      // Simular detecção de voz
      const voiceInterval = setInterval(() => {
        setVoiceLevel(Math.random() * 100)
      }, 100)

      // Simular comando de voz ocasional
      const commandTimeout = setTimeout(() => {
        const randomCommand = voiceCommands[Math.floor(Math.random() * voiceCommands.length)]
        setCurrentCommand(randomCommand)
        onVoiceCommand?.(randomCommand)
        
        setTimeout(() => setCurrentCommand(''), 3000)
      }, Math.random() * 5000 + 2000)

      return () => {
        clearInterval(voiceInterval)
        clearTimeout(commandTimeout)
      }
    } else {
      setVoiceLevel(0)
      setCurrentCommand('')
    }
  }, [isListening, onVoiceCommand])

  useEffect(() => {
    // Simular detecção de gestos aleatória
    const gestureInterval = setInterval(() => {
      if (Math.random() < 0.1) { // 10% de chance a cada segundo
        const randomGesture = gestures[Math.floor(Math.random() * gestures.length)]
        setGestureDetected(randomGesture)
        onGestureDetected?.(randomGesture)
        
        setTimeout(() => setGestureDetected(null), 2000)
      }
    }, 1000)

    return () => clearInterval(gestureInterval)
  }, [onGestureDetected])

  return (
    <div className="space-y-4">
      {/* Controle de Voz */}
      {isListening && (
        <div className="bg-slate-800/50 border border-purple-400/30 rounded-lg p-3 backdrop-blur-md">
          <div className="flex items-center gap-2 mb-2">
            <Volume2 className="w-4 h-4 text-purple-400 animate-pulse" />
            <span className="text-sm text-purple-300">Controle por Voz Ativo</span>
          </div>
          
          {/* Visualizador de nível de voz */}
          <div className="flex items-center gap-1 mb-2">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className={`w-1 h-4 rounded-full transition-all duration-100 ${
                  voiceLevel > i * 10 
                    ? 'bg-gradient-to-t from-purple-600 to-purple-400' 
                    : 'bg-slate-600'
                }`}
              />
            ))}
          </div>

          {/* Comando atual */}
          {currentCommand && (
            <div className="flex items-center gap-2 p-2 bg-purple-600/20 rounded border border-purple-400/30">
              <MessageSquare className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-purple-200">"{currentCommand}"</span>
            </div>
          )}
        </div>
      )}

      {/* Controle por Gestos */}
      <div className="bg-slate-800/50 border border-cyan-400/30 rounded-lg p-3 backdrop-blur-md">
        <div className="flex items-center gap-2 mb-2">
          <Hand className="w-4 h-4 text-cyan-400" />
          <span className="text-sm text-cyan-300">Detecção de Gestos</span>
        </div>
        
        {gestureDetected ? (
          <div className="flex items-center gap-2">
            <Badge className="bg-cyan-600/80 text-white animate-pulse">
              {gestureDetected.name}
            </Badge>
            <span className="text-xs text-cyan-300">detectado</span>
          </div>
        ) : (
          <p className="text-xs text-gray-400">Aguardando gestos...</p>
        )}
      </div>

      {/* Comandos Disponíveis */}
      <div className="bg-slate-800/30 border border-gray-600/30 rounded-lg p-3 backdrop-blur-md">
        <h4 className="text-sm font-semibold text-gray-300 mb-2">Comandos Disponíveis</h4>
        <div className="space-y-1">
          <div className="text-xs text-gray-400">
            <strong className="text-purple-300">Voz:</strong> "Espelho, analise meu look"
          </div>
          <div className="text-xs text-gray-400">
            <strong className="text-cyan-300">Gestos:</strong> Acenar → Navegar | Polegar → Aceitar/Rejeitar
          </div>
        </div>
      </div>
    </div>
  )
}

export default VoiceGestureControl
