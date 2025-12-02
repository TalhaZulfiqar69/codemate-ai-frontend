import { Link } from "react-router-dom";
import { Footer } from "../components/footer";
import { Navigation } from "../components/navigation";
import { Brain, History, Shield } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-blend-overlay"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"
          }}
        />
        <div className="absolute inset-0 bg-white/80 dark:bg-gray-900/80"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white">
                Next-Gen AI Based <span className="text-chat-primary">Code Reviewer </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Experience the future of conversation with our advanced AI assistant. Get instant, intelligent responses to all your questions.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/register"
                className="px-8 py-4 bg-chat-primary text-white rounded-xl font-semibold hover:bg-green-600 transition-colors shadow-lg"
                data-testid="button-get-started"
              >
                Get Started Free
              </Link>
              <Link 
                to="/login"
                className="px-8 py-4 border-2 border-chat-primary text-chat-primary rounded-xl font-semibold hover:bg-chat-primary hover:text-white transition-colors"
                data-testid="button-sign-in"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Everything you need for intelligent conversations
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-gray-50 dark:bg-gray-800 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-chat-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Smart AI</h3>
              <p className="text-gray-600 dark:text-gray-300">Advanced natural language processing for human-like conversations</p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gray-50 dark:bg-gray-800 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <History className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white"> Manage History</h3>
              <p className="text-gray-600 dark:text-gray-300">Keep track of all your code review with organized history</p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gray-50 dark:bg-gray-800 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Secure & Private</h3>
              <p className="text-gray-600 dark:text-gray-300">Your conversations are encrypted and completely private</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-chat-primary">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Code Review Like a Pro?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Join thousands of users already using our CodeMate AI platform
          </p>
          <Link 
            to="/register"
            className="px-8 py-4 bg-white text-chat-primary rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg"
            data-testid="button-create-account"
          >
            Create Your Account
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
