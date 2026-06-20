"use client";

import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  IconButton,
  Paper,
  Typography,
  TextField,
  Button,
  Avatar,
  Stack,
  Chip
} from '@mui/material';
import {
  ChatBubbleOutlined as ChatIcon,
  Close as CloseIcon,
  Send as SendIcon,
  SmartToyOutlined as BotIcon
} from '@mui/icons-material';
import { STORE_DETAILS } from '@/data/mockData';

interface Message {
  sender: 'bot' | 'user';
  text: string;
  timestamp: Date;
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: "Hello! Welcome to Chittu Collections. 🌸 How can I help you today? I can share discount codes, discuss custom Aari work blouse designs, or help you locate our boutique in Neyveli.",
      timestamp: new Date()
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, open]);

  const suggestions = [
    { label: "🌸 Current Offers", keyword: "offers" },
    { label: "🪡 Custom Aari Blouses", keyword: "aari work" },
    { label: "📍 Shop Address", keyword: "address" },
    { label: "📞 Call Boutique", keyword: "phone" }
  ];

  const getBotResponse = (text: string): string => {
    const query = text.toLowerCase();
    
    if (query.includes('offer') || query.includes('discount') || query.includes('promo') || query.includes('coupon') || query.includes('code')) {
      return "You can use code **CHITTU10** to get 10% off on orders above ₹1,500! We also have code **FESTIVE500** for ₹500 off on purchases above ₹5,000. Apply them in your cart!";
    }
    
    if (query.includes('aari') || query.includes('blouse') || query.includes('stitch') || query.includes('custom')) {
      return "We specialize in custom Aari embroidery blouses! You can request custom sleeve types and back neck designs during checkout or when viewing a saree. Or call us at +91 88709 79503 to send your patterns.";
    }
    
    if (query.includes('address') || query.includes('location') || query.includes('map') || query.includes('where') || query.includes('neyveli')) {
      return `Our boutique is located in Neyveli: **${STORE_DETAILS.address}**. Come visit us to see our unique collections in person!`;
    }
    
    if (query.includes('phone') || query.includes('call') || query.includes('number') || query.includes('contact') || query.includes('mobile')) {
      return `You can reach Chittu Collections directly at **${STORE_DETAILS.phone}** for immediate assistance, fabric enquiries, or order customization updates.`;
    }

    if (query.includes('hours') || query.includes('open') || query.includes('close') || query.includes('time')) {
      return `We are open Monday to Saturday from **${STORE_DETAILS.hours.weekdays}** and Sunday from **${STORE_DETAILS.hours.sunday}**. Currently, we are ${STORE_DETAILS.hours.status}!`;
    }

    if (query.includes('saree') || query.includes('kurti') || query.includes('dress') || query.includes('jewel') || query.includes('kids')) {
      return "We offer premium Silk Sarees, branded Kurtis, traditional Kids wear, and classic temple jewelry. Check out our 'Catalog' page in the top menu to view and filter all items!";
    }

    return "Thank you for reaching out! For instant order support or queries, feel free to call our boutique directly at +91 88709 79503. We're happy to assist you!";
  };

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      sender: 'user',
      text,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    // Simulate bot thinking
    setTimeout(() => {
      const botReplyText = getBotResponse(text);
      const botMsg: Message = {
        sender: 'bot',
        text: botReplyText,
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 600);
  };

  return (
    <Box sx={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1100 }}>
      {/* Chat button */}
      {!open && (
        <IconButton
          onClick={() => setOpen(true)}
          sx={{
            width: 60,
            height: 60,
            backgroundColor: 'secondary.main',
            color: 'secondary.contrastText',
            boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.15)',
            '&:hover': {
              backgroundColor: 'primary.main',
              transform: 'scale(1.05)',
            },
            transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
          aria-label="Open Chat Assistant"
        >
          <ChatIcon sx={{ fontSize: 28 }} />
        </IconButton>
      )}

      {/* Chat Window */}
      {open && (
        <Paper
          elevation={4}
          sx={{
            width: { xs: 320, sm: 360 },
            height: 480,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            borderRadius: 0,
            border: '1px solid',
            borderColor: 'divider',
            boxShadow: '0px 8px 30px rgba(0, 0, 0, 0.12)'
          }}
        >
          {/* Header */}
          <Box
            sx={{
              backgroundColor: 'secondary.main',
              color: 'secondary.contrastText',
              p: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <Stack sx={{ alignItems: 'center' }} direction="row" spacing={1.5}>
              <Avatar sx={{ backgroundColor: 'rgba(250, 249, 246, 0.2)', width: 32, height: 32 }}>
                <BotIcon sx={{ fontSize: 20, color: 'secondary.contrastText' }} />
              </Avatar>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700, letterSpacing: '0.05em' }}>
                  Chittu Assistant
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.8, fontSize: '0.65rem' }}>
                  Online • Boutique Support
                </Typography>
              </Box>
            </Stack>
            <IconButton size="small" onClick={() => setOpen(false)} sx={{ color: 'secondary.contrastText' }}>
              <CloseIcon sx={{ fontSize: 20 }} />
            </IconButton>
          </Box>

          {/* Messages */}
          <Box sx={{ flexGrow: 1, p: 2, overflowY: 'auto', backgroundColor: '#FAF9F6', display: 'flex', flexDirection: 'column', gap: 2 }}>
            {messages.map((msg, index) => (
              <Box
                key={index}
                sx={{
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%',
                }}
              >
                <Box
                  sx={{
                    backgroundColor: msg.sender === 'user' ? 'secondary.main' : 'background.paper',
                    color: msg.sender === 'user' ? 'secondary.contrastText' : 'text.primary',
                    p: 1.5,
                    border: '1px solid',
                    borderColor: msg.sender === 'user' ? 'secondary.main' : 'divider',
                    fontSize: '0.8rem',
                  }}
                >
                  <Typography variant="body2" sx={{ fontSize: '0.8rem', whiteSpace: 'pre-line' }}>
                    {msg.text}
                  </Typography>
                </Box>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5, textAlign: msg.sender === 'user' ? 'right' : 'left', fontSize: '0.65rem' }}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Typography>
              </Box>
            ))}
            <div ref={messagesEndRef} />
          </Box>

          {/* Suggestions Chips */}
          <Box sx={{ px: 2, py: 1.5, borderTop: '1px solid', borderColor: 'divider', backgroundColor: '#FFFFFF' }}>
            <Stack direction="row" spacing={1} sx={{ overflowX: 'auto', pb: 0.5 }} className="hide-scrollbar">
              {suggestions.map((sug) => (
                <Chip
                  key={sug.label}
                  label={sug.label}
                  onClick={() => handleSend(sug.keyword)}
                  sx={{
                    fontSize: '0.7rem',
                    borderRadius: 0,
                    cursor: 'pointer',
                    '&:hover': {
                      backgroundColor: 'rgba(61, 74, 62, 0.08)'
                    }
                  }}
                />
              ))}
            </Stack>
          </Box>

          {/* Input Box */}
          <Box
            component="form"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            sx={{
              p: 1.5,
              borderTop: '1px solid',
              borderColor: 'divider',
              display: 'flex',
              gap: 1,
              backgroundColor: '#FFFFFF'
            }}
          >
            <TextField
              placeholder="Ask about sarees, Aari blouses, offers..."
              size="small"
              fullWidth
              value={input}
              onChange={(e) => setInput(e.target.value)}
              sx={{
                '& .MuiInputBase-input': { fontSize: '0.8rem' }
              }}
            />
            <Button
              type="submit"
              variant="contained"
              sx={{
                minWidth: 46,
                p: 0,
                backgroundColor: 'secondary.main',
                '&:hover': { backgroundColor: 'primary.main' }
              }}
            >
              <SendIcon sx={{ fontSize: 16 }} />
            </Button>
          </Box>
        </Paper>
      )}
    </Box>
  );
}
