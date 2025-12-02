import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "./theme-provider";
import { Bot, Home, MessageCircle, User, Moon, Sun, Menu } from "lucide-react";
import { useIsMobile } from "../hooks/use-mobile";

export function Navigation() {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 z-50">
        <div className="flex justify-around py-2">
          <Link 
            to="/" 
            className="flex flex-col items-center p-2 text-gray-600 dark:text-gray-400 hover:text-chat-primary transition-colors"
            data-testid="link-home"
          >
            <Home className="w-5 h-5" />
            <span className="text-xs mt-1">Home</span>
          </Link>
          <Link 
            to="/dashboard" 
            className="flex flex-col items-center p-2 text-gray-600 dark:text-gray-400 hover:text-chat-primary transition-colors"
            data-testid="link-dashboard"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="text-xs mt-1">CodeMate</span>
          </Link>
          <Link 
            to="/profile" 
            className="flex flex-col items-center p-2 text-gray-600 dark:text-gray-400 hover:text-chat-primary transition-colors"
            data-testid="link-profile"
          >
            <User className="w-5 h-5" />
            <span className="text-xs mt-1">Profile</span>
          </Link>
          <button 
            onClick={toggleTheme}
            className="flex flex-col items-center p-2 text-gray-600 dark:text-gray-400 hover:text-chat-primary transition-colors"
            data-testid="button-theme-toggle"
          >
            {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-yellow-400" />}
            <span className="text-xs mt-1">Theme</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-4" data-testid="link-logo">
            <Bot className="w-8 h-8 text-chat-primary" />
            <span className="text-xl font-semibold text-gray-900 dark:text-white">CodeMate AI</span>
          </Link>
          <div className="flex items-center space-x-4">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              data-testid="button-theme-toggle-desktop"
            >
              {theme === "light" ? 
                <Moon className="w-5 h-5 text-gray-600 dark:text-gray-400" /> : 
                <Sun className="w-5 h-5 text-yellow-400" />
              }
            </button>
            <Link 
              to="/profile"
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              data-testid="link-profile-desktop"
            >
              <User className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
