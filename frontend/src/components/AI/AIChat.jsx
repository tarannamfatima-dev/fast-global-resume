import React, { useState, useRef, useEffect } from 'react';
import { Card, Form, Button, Spinner, Badge } from 'react-bootstrap';
import { Send, User, Bot, Sparkles, RefreshCw } from 'lucide-react';
import { useAI } from '../../hooks/useAI';

const AIChat = ({ resumeData, onApplySuggestion }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: "Hi! I'm your AI resume assistant. I can help you:\n\n• Improve your resume content\n• Generate better bullet points\n• Answer questions about your resume\n• Suggest skills to add\n\nWhat would you like help with?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const messagesEndRef = useRef(null);
  const { optimizeBulletPoints } = useAI();

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      // Check if user is asking for bullet optimization
      if (input.toLowerCase().includes('optimize') || input.toLowerCase().includes('improve bullet')) {
        const result = await optimizeBulletPoints(
          input,
          resumeData?.experience?.[0]?.description || ''
        );
        
        const aiMessage = {
          id: Date.now() + 1,
          role: 'assistant',
          content: result?.optimized || "I've analyzed your content. Here are some suggestions to improve it.",
          suggestions: result?.suggestions || [],
          timestamp: new Date()
        };
        setMessages(prev => [...prev, aiMessage]);
        if (result?.suggestions) {
          setSuggestions(result.suggestions);
        }
      } else {
        // Generic AI response
        const aiMessage = {
          id: Date.now() + 1,
          role: 'assistant',
          content: getAIResponse(input, resumeData),
          timestamp: new Date()
        };
        setMessages(prev => [...prev, aiMessage]);
      }
    } catch (error) {
      console.error('AI Error:', error);
      const errorMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: "I'm having trouble processing that request. Please try again or rephrase your question.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const getAIResponse = (input, data) => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('summary') || lowerInput.includes('profile')) {
      return `Based on your experience, here's a suggested summary:

${data?.full_name || 'Professional'} is a ${data?.title || 'dedicated professional'} with expertise in ${data?.skills?.slice(0, 3).join(', ') || 'their field'}. Proven track record of delivering results through ${data?.experience?.[0]?.title || 'leadership'} and strong communication skills. Passionate about driving innovation and contributing to team success.

To make it stronger, try:
• Add a quantifiable achievement
• Include your years of experience
• Mention industry-specific keywords`;
    }
    
    if (lowerInput.includes('skill') || lowerInput.includes('skills')) {
      const currentSkills = data?.skills || [];
      return `Current skills: ${currentSkills.join(', ') || 'No skills listed'}

Suggested skills to add:
• Project Management
• Cross-functional Collaboration
• Data Analysis
• Strategic Planning
• Technical Writing

Would you like me to elaborate on any of these?`;
    }
    
    if (lowerInput.includes('experience') || lowerInput.includes('work')) {
      return `To make your work experience stronger:

Current: ${data?.experience?.[0]?.title || 'Your role'}

Try this format:
• Use action verbs (Led, Managed, Developed, Implemented)
• Include numbers (Managed team of 10, Increased sales by 25%)
• Focus on results, not just tasks
• Tailor to the job you're applying for

Example: "Led cross-functional team of 8 developers to deliver a $2M project 3 months ahead of schedule."`;
    }
    
    if (lowerInput.includes('ats') || lowerInput.includes('keyword')) {
      return `🔍 ATS Optimization Tips:

1. Use keywords from the job description
2. Avoid tables, columns, and graphics
3. Use standard section headings (Experience, Education, Skills)
4. Save as a Word document or PDF
5. Include a skills section with relevant keywords

Would you like me to help you identify specific keywords for your industry?`;
    }

    return "I'm here to help! You can ask me about:\n\n• 📝 Improving your summary\n• 💼 Optimizing work experience bullet points\n• ⚡ Adding relevant skills\n• 🎯 ATS optimization\n• 📊 Quantifying achievements\n\nWhat would you like to focus on?";
  };

  const applySuggestion = (suggestion) => {
    if (onApplySuggestion) {
      onApplySuggestion(suggestion);
    }
  };

  return (
    <Card className="shadow-sm border-0 h-100">
      <Card.Header className="bg-primary text-white py-2">
        <div className="d-flex align-items-center gap-2">
          <Sparkles size={20} />
          <span className="fw-bold">AI Resume Assistant</span>
          <Badge bg="light" text="dark" className="ms-2">Beta</Badge>
        </div>
      </Card.Header>
      <Card.Body className="d-flex flex-column" style={{ height: '500px' }}>
        {/* Messages */}
        <div className="flex-grow-1 overflow-auto" style={{ maxHeight: '360px' }}>
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`d-flex gap-2 mb-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`rounded-circle p-1 flex-shrink-0 ${
                  msg.role === 'user' ? 'bg-primary' : 'bg-secondary'
                }`}
                style={{ width: 32, height: 32 }}
              >
                <div className="d-flex align-items-center justify-content-center h-100 text-white">
                  {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
              </div>
              <div
                className={`p-2 rounded-3 ${
                  msg.role === 'user'
                    ? 'bg-primary text-white'
                    : 'bg-light border'
                }`}
                style={{ maxWidth: '80%' }}
              >
                <div className="text-sm" style={{ whiteSpace: 'pre-wrap' }}>
                  {msg.content}
                </div>
                {msg.suggestions?.length > 0 && (
                  <div className="mt-2">
                    <small className="text-muted d-block mb-1">Suggested improvements:</small>
                    {msg.suggestions.map((s, i) => (
                      <button
                        key={i}
                        className="btn btn-sm btn-outline-primary me-1 mb-1"
                        onClick={() => applySuggestion(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="d-flex gap-2 mb-3">
              <div className="bg-secondary rounded-circle p-1" style={{ width: 32, height: 32 }}>
                <Bot size={16} className="text-white m-1" />
              </div>
              <div className="bg-light border rounded-3 p-2">
                <Spinner animation="grow" size="sm" className="me-1" />
                <Spinner animation="grow" size="sm" className="me-1" />
                <Spinner animation="grow" size="sm" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions Panel */}
        {suggestions.length > 0 && (
          <div className="border-top pt-2 mb-2">
            <small className="text-muted">Quick Apply:</small>
            <div className="d-flex flex-wrap gap-1 mt-1">
              {suggestions.slice(0, 4).map((s, i) => (
                <button
                  key={i}
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => applySuggestion(s)}
                >
                  {s.length > 30 ? s.slice(0, 30) + '...' : s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <Form.Group className="d-flex gap-2 mt-2">
          <Form.Control
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && !loading && handleSend()}
            placeholder="Ask about your resume..."
            disabled={loading}
          />
          <Button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="flex-shrink-0"
          >
            {loading ? <Spinner size="sm" /> : <Send size={18} />}
          </Button>
        </Form.Group>
      </Card.Body>
    </Card>
  );
};

export default AIChat;