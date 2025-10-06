'use client';

import { useEffect, useRef, useState } from 'react';
import { v4 as uuid } from 'uuid';
import { motion, AnimatePresence } from 'framer-motion';
import { Send } from 'lucide-react';

import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Workflow } from '@/components/types';
import { ButterflowWorkflowVisualization } from '@/components/workflow-visualization';
import { SiteHeader } from '@/components/site-header';

// ---------------------------
// Message Types
// ---------------------------
interface LangChainMessageContent {
  type: 'text';
  text: string;
}

interface LangChainMessage {
  id?: string;
  type: 'human' | 'ai' | 'system' | 'tool';
  content: string | LangChainMessageContent[];
  tool_call_id?: string;
  complete?: boolean;
}

// ---------------------------
// Thinking Loader
// ---------------------------
const ThinkingDots = () => (
  <div className="flex gap-1 p-2">
    <motion.span
      className="h-2 w-2 rounded-full bg-primary"
      animate={{ y: [0, -4, 0] }}
      transition={{ repeat: Infinity, duration: 0.6 }}
    />
    <motion.span
      className="h-2 w-2 rounded-full bg-primary"
      animate={{ y: [0, -4, 0] }}
      transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
    />
    <motion.span
      className="h-2 w-2 rounded-full bg-primary"
      animate={{ y: [0, -4, 0] }}
      transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
    />
  </div>
);

// ---------------------------
// Landing Input
// ---------------------------
const LandingInput = ({ onSubmit }: { onSubmit: (msg: string) => void }) => {
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSubmit(input);
      setInput('');
    }
  };

  return (
    <motion.div
      className="h-[calc(100vh-70px)] flex flex-col items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1 className="mb-8 text-4xl font-bold">Workflow AI</h1>
      <form
        onSubmit={handleSubmit}
        className="group relative w-full max-w-lg focus-within:scale-105"
      >
        <Input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything..."
          className="h-14 pr-12 text-lg shadow-lg"
        />
        <Button
          type="submit"
          size="icon"
          className="absolute right-1 top-1/2 -translate-y-1/2 opacity-70 group-hover:opacity-100"
          disabled={!input.trim()}
        >
          <Send className="h-5 w-5" />
        </Button>
      </form>
    </motion.div>
  );
};

// ---------------------------
// Chat Message
// ---------------------------
const Message = ({ message }: { message: LangChainMessage }) => {
  const isAi = message.type === 'ai';
  return (
    <motion.div
      className={cn(
        'flex w-full gap-2 p-4 rounded-md',
        isAi ? 'bg-muted/50' : 'bg-background'
      )}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div
        className={cn(
          'flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full',
          isAi ? 'bg-primary text-primary-foreground' : 'bg-muted'
        )}
      >
        {isAi ? 'AI' : 'Y'}
      </div>
      <div className="flex-1">
        {typeof message.content === 'string'
          ? message.content
          : message.content.map((c) => c.text).join('')}
      </div>
    </motion.div>
  );
};

// ---------------------------
// Chat Interface
// ---------------------------
const ChatInterface = ({
  messages,
  isLoading,
  onSendMessage,
  workflow,
}: {
  messages: LangChainMessage[];
  isLoading: boolean;
  onSendMessage: (msg: string) => void;
  workflow: Workflow | null;
}) => {
  const [input, setInput] = useState('');
  const [showMobileView, setShowMobileView] = useState<'chat' | 'workflow'>(
    'chat'
  );
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };

  const hasWorkflow = workflow !== null;

  return (
    <div className="h-[calc(100vh-70px)] w-full px-4 py-2 md:px-8">
      {/* Mobile Toggle */}
      <div className="mb-2 flex md:hidden">
        <Button
          variant={showMobileView === 'chat' ? 'default' : 'outline'}
          onClick={() => setShowMobileView('chat')}
          className="flex-1 rounded-none"
        >
          Chat
        </Button>
        <Button
          variant={showMobileView === 'workflow' ? 'default' : 'outline'}
          onClick={() => setShowMobileView('workflow')}
          className="flex-1 rounded-none"
          disabled={!hasWorkflow}
        >
          Workflow {hasWorkflow && <Badge className="ml-2">1</Badge>}
        </Button>
      </div>

      <div className="relative flex h-[calc(100%-40px)] w-full md:h-full">
        {/* Left Pane */}
        <motion.div
          layout
          className={cn(
            'flex h-full overflow-hidden',
            hasWorkflow ? 'md:w-2/5' : 'w-full md:max-w-2xl mx-auto',
            showMobileView === 'workflow' ? 'hidden md:block' : 'block'
          )}
        >
          <Card className="flex h-full w-full flex-col overflow-hidden shadow-lg rounded-2xl">
            <CardHeader className="pb-0">
              <CardTitle>Chat</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col overflow-hidden pb-0">
              <div className="flex-1 overflow-y-auto p-2 space-y-2">
                {messages.map((m, i) => (
                  <Message key={i} message={m} />
                ))}
                {isLoading && <ThinkingDots />}
                <div ref={messagesEndRef} />
              </div>

              <form onSubmit={handleSubmit} className="border-t p-4">
                <div className="flex gap-2">
                  <Textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your message..."
                    className="min-h-[60px] resize-none"
                  />
                  <Button type="submit" disabled={!input.trim() || isLoading}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Right Pane */}
        <AnimatePresence>
          {hasWorkflow && (
            <motion.div
              key="workflow-pane"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.3 }}
              className={cn(
                'hidden md:flex h-full overflow-hidden md:w-3/5',
                showMobileView === 'chat' ? 'hidden md:flex' : 'flex'
              )}
            >
              <Card className="flex h-full w-full flex-col overflow-hidden shadow-lg rounded-2xl">
                <CardHeader className="pb-0 flex justify-between">
                  <CardTitle>Workflow Diagram</CardTitle>
                  <Button size="sm" variant="outline">
                    Preview
                  </Button>
                </CardHeader>
                <CardContent className="flex-1 p-0 pt-2">
                  <ButterflowWorkflowVisualization
                    workflow={{ workflow }}
                    tasks={[]}
                  />
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// ---------------------------
// Layout Page
// ---------------------------
export default function LayoutPage() {
  const [messages, setMessages] = useState<LangChainMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [chatStarted, setChatStarted] = useState(false);
  const [workflow, setWorkflow] = useState<Workflow | null>(null);
  const _threadId = useRef(uuid());

  const handleSendMessage = async (content: string) => {
    if (!chatStarted) setChatStarted(true);

    setMessages((prev) => [...prev, { id: uuid(), type: 'human', content }]);
    setIsLoading(true);

    try {
      await new Promise((res) => setTimeout(res, 1500));

      setMessages((prev) => [
        ...prev,
        {
          id: uuid(),
          type: 'ai',
          content:
            "I've created a workflow based on your request. You can see it on the right.",
        },
      ]);

      setWorkflow({
        version: '1.0',
        nodes: [
          { id: 'start', name: 'Start Node', type: 'automatic', steps: [] },
          {
            id: 'process',
            name: 'Process Data',
            type: 'automatic',
            depends_on: ['start'],
            steps: [],
          },
          {
            id: 'decision',
            name: 'Make Decision',
            type: 'manual',
            depends_on: ['process'],
            steps: [],
          },
          {
            id: 'success',
            name: 'Success Path',
            type: 'automatic',
            depends_on: ['decision'],
            steps: [],
          },
          {
            id: 'failure',
            name: 'Failure Path',
            type: 'automatic',
            depends_on: ['decision'],
            steps: [],
          },
          {
            id: 'end',
            name: 'End Node',
            type: 'automatic',
            depends_on: ['success', 'failure'],
            steps: [],
          },
        ],
      });
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: uuid(),
          type: 'ai',
          content:
            'Sorry, there was an error processing your request. Please try again.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section>
      <SiteHeader />
      <AnimatePresence mode="wait">
        {!chatStarted ? (
          <LandingInput key="landing" onSubmit={handleSendMessage} />
        ) : (
          <ChatInterface
            key="chat"
            messages={messages}
            isLoading={isLoading}
            onSendMessage={handleSendMessage}
            workflow={workflow}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
