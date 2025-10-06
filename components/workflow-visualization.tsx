'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

type Stage = 'idle' | 'thinking' | 'generating' | 'preview';

export default function WorkflowVisualization() {
  const [stage, setStage] = useState<Stage>('idle');
  const [input, setInput] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [previewContent, setPreviewContent] = useState('');

  // Simulate AI workflow transitions
  useEffect(() => {
    if (stage === 'thinking') {
      const timer = setTimeout(() => setStage('generating'), 2000);
      return () => clearTimeout(timer);
    }
    if (stage === 'generating') {
      const timer = setTimeout(() => {
        setGeneratedCode(`// Example Generated Code
import React from 'react';

export default function HelloWorld() {
  return <h1>Hello, World 👋</h1>;
}`);
        setPreviewContent(
          '<h1 class="text-3xl font-bold">Hello, World 👋</h1>'
        );
        setStage('preview');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  const handleSubmit = () => {
    if (!input.trim()) return;
    setStage('thinking');
  };

  return (
    <div className="flex h-[80vh] w-full flex-col items-center justify-center px-4 text-center">
      {/* Stage Transitions */}
      <AnimatePresence mode="wait">
        {stage === 'idle' && (
          <motion.div
            key="idle"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-4"
          >
            <h1 className="text-3xl font-semibold tracking-tight">
              Start something magical ✨
            </h1>
            <div className="flex w-full max-w-md items-center gap-2">
              <Input
                placeholder="Describe what to build..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <Button onClick={handleSubmit}>Go</Button>
            </div>
          </motion.div>
        )}

        {stage === 'thinking' && (
          <motion.div
            key="thinking"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-center gap-4"
          >
            <div className="h-4 w-4 animate-ping rounded-full bg-primary"></div>
            <p className="text-sm text-muted-foreground">
              Thinking... Planning your idea 🤔
            </p>
          </motion.div>
        )}

        {stage === 'generating' && (
          <motion.div
            key="generating"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-center gap-3"
          >
            <div className="flex space-x-2">
              <motion.div
                className="h-2 w-2 rounded-full bg-primary"
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 0.6 }}
              />
              <motion.div
                className="h-2 w-2 rounded-full bg-primary"
                animate={{ y: [0, -6, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 0.6,
                  delay: 0.2,
                }}
              />
              <motion.div
                className="h-2 w-2 rounded-full bg-primary"
                animate={{ y: [0, -6, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 0.6,
                  delay: 0.4,
                }}
              />
            </div>
            <p className="text-sm text-muted-foreground">
              Generating your code...
            </p>
          </motion.div>
        )}

        {stage === 'preview' && (
          <motion.div
            key="preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="flex w-full max-w-5xl flex-col items-center gap-8 md:flex-row"
          >
            {/* Code Panel */}
            <motion.div
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="w-full max-w-md"
            >
              <Card className="overflow-hidden bg-card/70 backdrop-blur-sm">
                <CardContent className="p-4">
                  <pre className="text-left text-sm text-muted-foreground">
                    {generatedCode}
                  </pre>
                </CardContent>
              </Card>
            </motion.div>

            {/* Preview Panel */}
            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className={cn(
                'flex h-64 w-full flex-1 items-center justify-center rounded-xl border bg-muted/10 p-4'
              )}
              dangerouslySetInnerHTML={{ __html: previewContent }}
            ></motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reset button at preview stage */}
      {stage === 'preview' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8"
        >
          <Button variant="outline" onClick={() => setStage('idle')}>
            Start Over
          </Button>
        </motion.div>
      )}
    </div>
  );
}

/*


💫 Summary of Features
✅ Smooth animated transitions between four phases.
✅ Uses Framer Motion for micro-interactions.
✅ Uses Shadcn UI (Button, Input, Card) for consistent design.
✅ Mocked AI “thinking” and “generation” timers.
✅ Code + Preview split layout, bolt.new-style.




*/
