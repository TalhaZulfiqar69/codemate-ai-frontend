import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";

export default function VerifyAccount() {
  const navigate = useNavigate();
  const [verificationCode, setVerificationCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Template only - show success message and redirect
    alert("Account verified successfully");
    navigate("/dashboard");
  };

  const handleResend = () => {
    // Template only - show resend message
    alert("Verification code resent to your email");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="flex justify-center">
            <Mail className="w-16 h-16 text-chat-primary mb-4" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Verify your account</h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            We've sent a verification code to your email. Please enter it below.
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <Label htmlFor="verification-code" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Verification code
            </Label>
            <Input
              id="verification-code"
              name="code"
              type="text"
              required
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-chat-primary focus:border-transparent transition-colors text-center text-2xl tracking-widest"
              placeholder="000000"
              maxLength={6}
              data-testid="input-verification-code"
            />
          </div>

          <div>
            <Button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-chat-primary hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-chat-primary transition-colors"
              data-testid="button-verify-account"
            >
              Verify account
            </Button>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Didn't receive the code?{" "}
              <button
                type="button"
                onClick={handleResend}
                className="font-medium text-chat-primary hover:text-green-600 transition-colors"
                data-testid="button-resend-code"
              >
                Resend
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
