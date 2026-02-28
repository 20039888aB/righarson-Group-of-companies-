import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSend, FiX, FiMessageCircle } from 'react-icons/fi'
import { RiRobot2Line } from 'react-icons/ri'
import axios from 'axios'

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      message: "Hello! I'm your Righason Group assistant. I can help you learn about our 33 companies across 14 industries. How can I assist you today?",
      suggestions: ['Tell me about all categories', 'List all companies', 'Agriculture companies']
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const sendMessage = async (message = null) => {
    const userMsg = message || inputMessage.trim()
    if (!userMsg) return

    // Add user message
    const newMessages = [...messages, { role: 'user', message: userMsg }]
    setMessages(newMessages)
    setInputMessage('')
    setIsLoading(true)

    try {
      const response = await axios.post('http://localhost:8000/api/chatbot/', {
        message: userMsg
      }, {
        timeout: 10000,
        headers: {
          'Content-Type': 'application/json',
        }
      })

      // Check if response has error
      if (response.data.error) {
        throw new Error(response.data.error)
      }

      // Add bot response
      setMessages([...newMessages, {
        role: 'bot',
        message: response.data.message || response.data.error || "I received your message but couldn't process it properly.",
        suggestions: response.data.suggestions || []
      }])
    } catch (error) {
      console.error('Chatbot error:', error)
      console.error('Error details:', error.response?.data || error.message)
      
      let errorMessage = "I'm sorry, I encountered an error. Please try again or contact support."
      
      if (error.code === 'ECONNREFUSED' || error.message?.includes('Network Error')) {
        errorMessage = "I can't connect to the server right now. Please make sure the backend server is running on port 8000."
      } else if (error.response?.status === 404) {
        errorMessage = "The chatbot API endpoint was not found. Please check the backend configuration."
      } else if (error.response?.status === 500) {
        errorMessage = "There was a server error. Please try again later or contact support."
      } else if (error.response?.data?.error) {
        errorMessage = `Error: ${error.response.data.error}`
      }
      
      setMessages([...newMessages, {
        role: 'bot',
        message: errorMessage,
        suggestions: ['Try again', 'Check backend server']
      }])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const handleSuggestionClick = (suggestion) => {
    sendMessage(suggestion)
  }

  return (
    <>
      {/* Chat Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-white transition-all ${
          isOpen 
            ? 'bg-righason-pink hover:bg-righason-pink/80' 
            : 'bg-gradient-to-br from-righason-gold via-righason-cyan to-righason-pink hover:from-righason-gold/90 hover:via-righason-cyan/90 hover:to-righason-pink/90 glow-pink'
        }`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
      >
        {isOpen ? <FiX size={24} /> : <FiMessageCircle size={24} />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-6 z-50 w-96 h-[600px] bg-gradient-to-br from-black/95 to-black/90 backdrop-blur-md rounded-lg shadow-2xl border-2 border-righason-gold/30 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-righason-gold via-righason-cyan to-righason-pink p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <RiRobot2Line className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="text-white font-bold">Righason Assistant</h3>
                  <p className="text-white/80 text-xs">Online • Knowledgeable</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-white/70 transition-colors"
              >
                <FiX size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
              {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-br from-righason-cyan to-righason-blue text-white'
                        : 'bg-gradient-to-br from-righason-gold/20 to-righason-gold/10 text-righason-white border border-righason-gold/30'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line leading-relaxed">{msg.message}</p>
                    
                    {/* Suggestions */}
                    {msg.suggestions && msg.suggestions.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {msg.suggestions.map((suggestion, sugIndex) => (
                          <button
                            key={sugIndex}
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="block w-full text-left text-xs bg-white/10 hover:bg-white/20 px-3 py-2 rounded transition-all glow-hover border border-righason-gold/30"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-gradient-to-br from-righason-gold/20 to-righason-gold/10 text-righason-white border border-righason-gold/30 rounded-lg p-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-righason-gold rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 bg-righason-gold rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 bg-righason-gold rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-righason-gold/20 bg-black/50">
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me about companies or categories..."
                  className="flex-1 bg-white/10 border border-righason-gold/30 rounded-lg px-4 py-2 text-white placeholder-white/50 focus:outline-none focus:border-righason-cyan focus:ring-2 focus:ring-righason-cyan/50"
                  disabled={isLoading}
                />
                <motion.button
                  onClick={() => sendMessage()}
                  disabled={isLoading || !inputMessage.trim()}
                  className="bg-gradient-to-r from-righason-cyan to-righason-blue text-white p-2 rounded-lg hover:from-righason-cyan/80 hover:to-righason-blue/80 transition-all disabled:opacity-50 disabled:cursor-not-allowed glow-cyan"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FiSend size={20} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Chatbot

