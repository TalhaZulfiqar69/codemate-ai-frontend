import { useState, useRef, useEffect } from "react";
import { Navigation } from "../components/navigation";
import { Bot, Plus, Menu, MoreVertical, Send } from "lucide-react";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { startChat } from "../apis/llm.api";
import Markdown from 'react-markdown'

// import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github.css"; 

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

interface Chat {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
}

export default function Dashboard() {
  const [messages, setMessages] = useState<Message[]>([
    // {
    //   id: "1",
    //   content: "Hello! I'm your AI assistant. I'm here to help you with any questions you might have. Feel free to ask me anything!",
    //   isUser: false,
    //   timestamp: new Date()
    // }
  ]);
  
  const [chats] = useState<Chat[]>([
    // {
    //   id: "1",
    //   title: "How to learn React?",
    //   lastMessage: "Great question! Here's how you can learn React effectively...",
    //   timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
    // },
    // {
    //   id: "2", 
    //   title: "Best practices for...",
    //   lastMessage: "Here are some best practices...",
    //   timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000) // Yesterday
    // },
    // {
    //   id: "3",
    //   title: "JavaScript debugging tips",
    //   lastMessage: "Here are some debugging tips...",
    //   timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
    // },
    // {
    //   id: "4",
    //   title: "CSS Grid vs Flexbox",
    //   lastMessage: "Both CSS Grid and Flexbox...",
    //   timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // 1 week ago
    // }
  ]);

  const [newMessage, setNewMessage] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async(e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    console.log("newMessage :", newMessage);
    const result = await startChat(newMessage);
    console.log("resresres :", result.data.data.message.response);

    const userMessage: Message = {
      id: Date.now().toString(),
      content: newMessage,
      isUser: true,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setNewMessage("");

    // if (result && result.data.status === 200) {

      // Simulate AI response (template only)
      setTimeout(() => {
        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          // content: "Thank you for your message! This is a template response. In a real application, this would be connected to an AI service. hahaahahahahahahah",
          content: result.data.data.message.response,
          isUser: false,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, aiResponse]);
      }, 1000);
    // }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as any);
    }
  };

  const startNewChat = () => {
    setMessages([
      // {
      //   id: "1",
      //   content: "Hello! I'm your AI assistant. I'm here to help you with any questions you might have. Feel free to ask me anything!",
      //   isUser: false,
      //   timestamp: new Date()
      // }
    ]);
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    if (diffInHours < 48) return "Yesterday";
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)} days ago`;
    return "1 week ago";
  };

  useEffect(() => {
    const handleResize = () => {
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
        textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
      }
    };

    if (textareaRef.current) {
      textareaRef.current.addEventListener('input', handleResize);
      return () => textareaRef.current?.removeEventListener('input', handleResize);
    }
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navigation />
      
      <div className="flex h-screen bg-white dark:bg-gray-900 pt-16 md:pt-16">
        {/* Sidebar */}
        <div className={`${isSidebarOpen ? 'block' : 'hidden'} md:flex md:w-64 md:flex-col absolute md:relative z-40 h-full`}>
          <div className="flex flex-col flex-grow border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 overflow-y-auto h-full">
            <div className="flex-grow">
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <Button
                  onClick={startNewChat}
                  className="w-full flex items-center justify-center px-4 py-3 bg-chat-primary text-white rounded-xl hover:bg-green-600 transition-colors"
                  data-testid="button-new-chat"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  New chat
                </Button>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                  Recent Chats
                </h3>
                <div className="space-y-2">
                  {chats.map((chat, index) => (
                    <div
                      key={chat.id}
                      className={`p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer transition-colors ${
                        index === 0 ? 'border-l-2 border-chat-primary' : ''
                      }`}
                      data-testid={`chat-item-${chat.id}`}
                    >
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {chat.title}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {formatTimestamp(chat.timestamp)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Overlay for mobile */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="border-b border-gray-200 dark:border-gray-700 p-4 bg-white dark:bg-gray-900">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <button 
                  className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                  data-testid="button-toggle-sidebar"
                >
                  <Menu className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
                <div>
                  <h1 className="text-lg font-semibold text-gray-900 dark:text-white">AI Assistant</h1>
                  <p className="text-sm text-gray-500 dark:text-gray-400">How can I help you today?</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button 
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  data-testid="button-chat-options"
                >
                  <MoreVertical className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
              </div>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6" data-testid="chat-messages">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start space-x-3 ${message.isUser ? 'justify-end' : ''}`}
              >
                {!message.isUser && (
                  <div className="flex-shrink-0 w-8 h-8 bg-chat-primary rounded-full flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                )}
                
                <div className={`flex-1 ${message.isUser ? 'flex justify-end' : ''}`}>
                  <div
                    className={`rounded-2xl p-4 max-w-3xl ${
                      message.isUser
                        ? 'bg-chat-primary text-white rounded-tr-md'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-tl-md'
                    }`}
                  >
                    {/* <p dangerouslySetInnerHTML={{ __html: message.content }} /> */}
                    <Markdown
                      remarkPlugins={[remarkGfm]}
                      rehypePlugins={[rehypeHighlight]}>
                        {message.content}
                    </Markdown>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 ml-4">
                    {formatTimestamp(message.timestamp)}
                  </p>
                </div>

                {message.isUser && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100" 
                      alt="User avatar" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <div className="border-t border-gray-200 dark:border-gray-700 p-4 bg-white dark:bg-gray-900 pb-20 md:pb-4">
            <form onSubmit={handleSubmit} className="flex items-end space-x-3">
              <div className="flex-1">
                <Textarea
                  ref={textareaRef}
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type your message..."
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-chat-primary focus:border-transparent resize-none transition-colors min-h-[48px] max-h-[120px]"
                  rows={1}
                  data-testid="textarea-message-input"
                />
              </div>
              <Button
                type="submit"
                disabled={!newMessage.trim()}
                className="p-3 bg-chat-primary text-white rounded-xl hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="button-send-message"
              >
                <Send className="w-5 h-5" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
