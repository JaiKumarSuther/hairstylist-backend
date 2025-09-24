const prisma = require('../config/database');
const OpenAI = require('openai');
const { asyncHandler, ValidationError } = require('../middleware/errorHandler');
const config = require('../config');

// Initialize OpenAI (only if API key is provided)
const openai = config.openaiApiKey ? new OpenAI({
  apiKey: config.openaiApiKey
}) : null;

// @desc    Get chat sessions
// @route   GET /api/chat/sessions
// @access  Private
const getChatSessions = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const sessions = await prisma.chatSession.findMany({
    where: { userId },
    orderBy: { updatedAt: 'desc' },
    take: 20
  });

  const transformedSessions = sessions.map(session => ({
    id: session.id,
    messages: session.messages,
    createdAt: session.createdAt,
    updatedAt: session.updatedAt
  }));

  res.json({
    success: true,
    data: transformedSessions
  });
});

// @desc    Get single chat session
// @route   GET /api/chat/sessions/:id
// @access  Private
const getChatSession = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  const session = await prisma.chatSession.findFirst({
    where: {
      id,
      userId
    }
  });

  if (!session) {
    throw new ValidationError('Chat session not found');
  }

  res.json({
    success: true,
    data: {
      id: session.id,
      messages: session.messages,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt
    }
  });
});

// @desc    Send message to AI
// @route   POST /api/chat/message
// @access  Private
const sendMessage = asyncHandler(async (req, res) => {
  const { content, sessionId } = req.body;
  const userId = req.user.id;

  if (!config.openaiApiKey) {
    return res.status(503).json({
      success: false,
      message: 'AI service is currently unavailable'
    });
  }

  try {
    // Get or create session
    let session;
    if (sessionId) {
      session = await prisma.chatSession.findFirst({
        where: {
          id: sessionId,
          userId
        }
      });
    }

    if (!session) {
      session = await prisma.chatSession.create({
        data: {
          userId,
          messages: []
        }
      });
    }

    // Add user message to session
    const userMessage = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date().toISOString()
    };

    const currentMessages = session.messages || [];
    const updatedMessages = [...currentMessages, userMessage];

    // Get AI response
    const aiResponse = await getAIResponse(content, updatedMessages);

    // Add AI message to session
    const aiMessage = {
      id: (Date.now() + 1).toString(),
      type: 'ai',
      content: aiResponse,
      timestamp: new Date().toISOString()
    };

    const finalMessages = [...updatedMessages, aiMessage];

    // Update session with new messages
    await prisma.chatSession.update({
      where: { id: session.id },
      data: {
        messages: finalMessages,
        updatedAt: new Date()
      }
    });

    res.json({
      success: true,
      data: {
        sessionId: session.id,
        userMessage,
        aiMessage
      }
    });
  } catch (error) {
    console.error('AI Chat error:', error);
    
    // Fallback response
    const fallbackResponse = {
      id: (Date.now() + 1).toString(),
      type: 'ai',
      content: "I'm sorry, I'm having trouble processing your request right now. Please try again later.",
      timestamp: new Date().toISOString()
    };

    res.json({
      success: true,
      data: {
        sessionId: sessionId || null,
        userMessage: {
          id: Date.now().toString(),
          type: 'user',
          content,
          timestamp: new Date().toISOString()
        },
        aiMessage: fallbackResponse
      }
    });
  }
});

// @desc    Get AI response
// @route   POST /api/chat/ai-response
// @access  Private
const getAIResponse = async (userMessage, conversationHistory = []) => {
  // If OpenAI is not configured, return a fallback response
  if (!openai) {
    return "I'm sorry, but the AI chat feature is not currently available. Please check back later or contact support if you need assistance.";
  }

  try {
    const systemPrompt = `You are a professional hairstyling AI assistant. You help hairstylists with:
- Hair cutting techniques and tips
- Color theory and application
- Styling and blowout techniques
- Product recommendations
- Business advice for stylists
- Troubleshooting common issues

Be professional, helpful, and specific. Provide practical advice that hairstylists can use. If you're unsure about something, say so and suggest consulting with a mentor or taking a workshop.

Keep responses concise but informative.`;

    const messages = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory.slice(-10).map(msg => ({
        role: msg.type === 'user' ? 'user' : 'assistant',
        content: msg.content
      })),
      { role: 'user', content: userMessage }
    ];

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages,
      max_tokens: 500,
      temperature: 0.7
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error('OpenAI API error:', error);
    throw error;
  }
};

// @desc    Delete chat session
// @route   DELETE /api/chat/sessions/:id
// @access  Private
const deleteChatSession = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  const session = await prisma.chatSession.findFirst({
    where: {
      id,
      userId
    }
  });

  if (!session) {
    throw new ValidationError('Chat session not found');
  }

  await prisma.chatSession.delete({
    where: { id }
  });

  res.json({
    success: true,
    message: 'Chat session deleted successfully'
  });
});

// @desc    Get quick suggestions
// @route   GET /api/chat/suggestions
// @access  Private
const getQuickSuggestions = asyncHandler(async (req, res) => {
  const suggestions = [
    'How to cut layers?',
    'Best products for curly hair',
    'Color correction tips',
    'Updo for wedding',
    'Blowout techniques',
    'Hair cutting safety tips',
    'Client consultation questions',
    'Pricing strategies',
    'Marketing for stylists',
    'Hair care recommendations'
  ];

  res.json({
    success: true,
    data: suggestions
  });
});

module.exports = {
  getChatSessions,
  getChatSession,
  sendMessage,
  deleteChatSession,
  getQuickSuggestions
};
