import { cn } from "@/lib/utils";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Terminal({
  commands = [],
  outputs = {},
  typingSpeed = 40,
  delayBetweenCommands = 800,
  className,
}) {
  const [currentCommandIndex, setCurrentCommandIndex] = useState(0);
  const [displayedCommands, setDisplayedCommands] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentText, setCurrentText] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [displayedCommands, currentText, isTyping]);

  useEffect(() => {
    if (currentCommandIndex >= commands.length || isTyping) return;

    const startTyping = async () => {
      const command = commands[currentCommandIndex];
      if (!command) return;

      setIsTyping(true);
      setCurrentText("");
      let i = 0;

      const typingInterval = setInterval(() => {
        if (i < command.length) {
          const char = command[i];
          if (char !== undefined) {
            setCurrentText((prev) => prev + char);
          }
          i++;
        } else {
          clearInterval(typingInterval);
          
          // Realistic delay after command is typed before showing outputs
          setTimeout(() => {
            setDisplayedCommands((prev) => [
              ...prev,
              {
                command,
                outputs: outputs[currentCommandIndex] || [],
              },
            ]);
            setCurrentText("");
            setIsTyping(false);
            
            // Wait a bit before starting the next command
            setTimeout(() => {
              setCurrentCommandIndex((prev) => prev + 1);
            }, delayBetweenCommands);
          }, 600); 
        }
      }, typingSpeed);
    };

    startTyping();
  }, [currentCommandIndex, commands, outputs, typingSpeed, delayBetweenCommands]);

  const restart = () => {
    setCurrentCommandIndex(0);
    setDisplayedCommands([]);
    setCurrentText("");
    setIsTyping(false);
  };

  return (
    <div
      className={cn(
        "mx-auto w-full max-w-3xl overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#050505] shadow-[0_30px_100px_rgba(2,199,83,0.12)] relative group flex flex-col",
        className
      )}>
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-5 py-4 shrink-0">
        <div className="flex items-center gap-1.5">
          <div className="h-3 w-3 rounded-full bg-red-500" />
          <div className="h-3 w-3 rounded-full bg-yellow-500" />
          <div className="h-3 w-3 rounded-full bg-brand" />
        </div>
        <div className="flex-1 text-center">
          <span className="truncate font-mono text-xs text-white/40">projex - bash</span>
        </div>
        <div className="w-[52px] flex justify-end">
          {currentCommandIndex >= commands.length && !isTyping && (
            <button
              onClick={restart}
              className="text-[10px] font-mono text-[#02C753] border border-[#02C753]/40 rounded px-1.5 py-0.5 hover:bg-[#02C753]/10 transition-all"
            >
              ↺
            </button>
          )}
        </div>
      </div>

      <div
        ref={scrollRef}
        className="space-y-3 p-5 font-mono text-sm overflow-y-auto flex-1 scrollbar-hide"
        style={{
          fontFamily: "'Fira Code', 'Source Code Pro', 'Courier New', monospace",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        <style>{`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
        `}</style>
        <AnimatePresence mode="popLayout">
          {displayedCommands.map((item, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-2"
            >
              <TerminalInput>{item.command}</TerminalInput>
              {item.outputs.map((output, oIdx) => (
                <motion.div
                  key={oIdx}
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: oIdx * 0.1, duration: 0.2 }}
                >
                  <TerminalOutput>{output}</TerminalOutput>
                </motion.div>
              ))}
            </motion.div>
          ))}
        </AnimatePresence>
        {isTyping && (
          <TerminalInput>
            {currentText}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="inline-block w-2 h-4 ml-1 bg-[#02C753] align-middle"
            />
          </TerminalInput>
        )}
      </div>
    </div>
  );
}

export function TerminalInput({ children, className }) {
  return (
    <div className={cn("whitespace-pre text-white/90 font-mono", className)} style={{ fontFamily: "'Fira Code', monospace" }}>
      <span className="mr-2 text-[#02C753]">$</span>
      {children}
    </div>
  );
}

export function TerminalOutput({ children, className }) {
  const isSuccess = typeof children === 'string' && (children.startsWith('✔') || children.includes('🚀'));
  const isError = typeof children === 'string' && (children.startsWith('✖') || children.includes('Error'));

  return (
    <div
      className={cn(
        "whitespace-pre-wrap break-words pl-5 font-mono",
        isSuccess ? "text-[#02C753]" : isError ? "text-red-400" : "text-white/60",
        className
      )}
      style={{ fontFamily: "'Fira Code', monospace" }}
    >
      {children}
    </div>
  );
}
