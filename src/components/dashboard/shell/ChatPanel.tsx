'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

interface ChatMessage {
  id: string;
  type: 'user' | 'agent' | 'system';
  content: string;
  timestamp: Date;
  actionDraft?: {
    type: string;
    description: string;
    details: string;
  };
}

type FocusMode = 'normal' | 'chat-focus';

const DEFAULT_WIDTH = 25; // 25% of container
const MIN_WIDTH_PX = 320;
const MAX_WIDTH_PERCENT = 50;
const CHAT_FOCUS_WIDTH = 50; // 45-55% range, using 50%

export default function ChatPanel() {
  // Load persisted state from localStorage
  const [width, setWidth] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('chatPanelWidth');
      if (saved) {
        const parsed = parseFloat(saved);
        if (!isNaN(parsed) && parsed >= 0 && parsed <= 100) {
          return parsed;
        }
      }
    }
    return DEFAULT_WIDTH;
  });

  const [isCollapsed, setIsCollapsed] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('chatPanelCollapsed');
      return saved === 'true';
    }
    return false;
  });

  const [focusMode, setFocusMode] = useState<FocusMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('chatPanelFocusMode') as FocusMode;
      if (saved && ['normal', 'chat-focus'].includes(saved)) {
        return saved;
      }
    }
    return 'normal';
  });

  const [previousWidth, setPreviousWidth] = useState(DEFAULT_WIDTH);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = sessionStorage.getItem('chatMessages');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          return parsed.map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp),
          }));
        } catch {
          // Fall through to default
        }
      }
    }
    return [
      {
        id: '1',
        type: 'system',
        content: 'Chat is the source of truth for all actions. UI components draft actions here for your confirmation.',
        timestamp: new Date(),
      },
    ];
  });
  
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const resizeRef = useRef<HTMLDivElement>(null);
  const isResizingRef = useRef(false);

  // Persist state to localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('chatPanelWidth', width.toString());
    }
  }, [width]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('chatPanelCollapsed', isCollapsed.toString());
    }
  }, [isCollapsed]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('chatPanelFocusMode', focusMode);
    }
  }, [focusMode]);

  // Persist messages to sessionStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('chatMessages', JSON.stringify(messages));
    }
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Handle focus mode changes
  useEffect(() => {
    if (focusMode === 'chat-focus') {
      // Save current width if it's a normal width
      if (width > 0 && width !== CHAT_FOCUS_WIDTH) {
        setPreviousWidth(width);
      }
      setWidth(CHAT_FOCUS_WIDTH);
      setIsCollapsed(false);
    } else if (focusMode === 'normal') {
      // Restore from chat-focus
      if (width === CHAT_FOCUS_WIDTH) {
        const restoreWidth = previousWidth > 0 ? previousWidth : DEFAULT_WIDTH;
        setWidth(restoreWidth);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusMode]);

  // Resize handler
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    isResizingRef.current = true;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizingRef.current) return;

      // Get the parent container (dashboard main area)
      const container = panelRef.current?.parentElement?.parentElement;
      if (!container) return;

      const containerWidth = container.offsetWidth;
      const containerRect = container.getBoundingClientRect();
      const newWidthPx = containerRect.right - e.clientX;
      const newWidthPercent = (newWidthPx / containerWidth) * 100;

      // Calculate min/max in percent
      const minWidthPercent = (MIN_WIDTH_PX / containerWidth) * 100;
      const maxWidthPercent = MAX_WIDTH_PERCENT;

      let clampedWidth = Math.max(minWidthPercent, Math.min(maxWidthPercent, newWidthPercent));

      // Only update if focus mode is normal
      if (focusMode === 'normal') {
        setWidth(clampedWidth);
      }
    };

    const handleMouseUp = () => {
      if (isResizingRef.current) {
        isResizingRef.current = false;
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
      }
    };

    if (isResizingRef.current) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [focusMode]);

  const handleCollapse = () => {
    if (isCollapsed) {
      setIsCollapsed(false);
      setFocusMode('normal');
    } else {
      setPreviousWidth(width);
      setIsCollapsed(true);
      setFocusMode('normal');
    }
  };

  const handleFocusModeChange = (mode: FocusMode) => {
    setFocusMode(mode);
  };

  // Listen for drafted actions from UI components
  useEffect(() => {
    const handleDraftAction = (event: CustomEvent) => {
      const action = event.detail as { type: string; description: string; details: string };
      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        type: 'agent',
        content: `Drafted action: ${action.description}`,
        timestamp: new Date(),
        actionDraft: action,
      };
      setMessages((prev) => [...prev, newMessage]);
      
      // Auto-expand if collapsed
      if (isCollapsed) {
        setIsCollapsed(false);
        setFocusMode('normal');
      }
    };

    window.addEventListener('draftAction', handleDraftAction as EventListener);
    return () => {
      window.removeEventListener('draftAction', handleDraftAction as EventListener);
    };
  }, [isCollapsed, focusMode]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    // Simulate agent response
    setTimeout(() => {
      const agentMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'agent',
        content: 'Action confirmed. Executing...',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, agentMessage]);
    }, 500);
  };

  // Calculate actual width
  const actualWidth = isCollapsed ? 0 : width;
  const isHidden = actualWidth === 0;

  const handleRestoreChat = () => {
    if (isCollapsed) {
      setIsCollapsed(false);
      setFocusMode('normal');
    }
  };

  // Show floating button when collapsed
  const showFloatingButton = isCollapsed;

  // If collapsed, only show floating button
  if (isCollapsed) {
    return (
      <button
        onClick={handleRestoreChat}
        className="fixed right-4 bottom-4 w-14 h-14 bg-tem-accent text-tem-dark-1 rounded-full shadow-tem-glow hover:bg-tem-accent-soft transition-all duration-200 flex items-center justify-center z-50"
        aria-label="Open chat"
      >
        <span className="text-2xl">💬</span>
      </button>
    );
  }

  return (
    <>
      <div
        className="relative h-full flex"
        style={{
          width: isHidden ? '0' : `${actualWidth}%`,
          minWidth: isHidden ? '0' : `${MIN_WIDTH_PX}px`,
          minHeight: 'calc(100vh - 56px - 48px)',
        }}
      >
        {/* Resize Handle */}
        {!isHidden && focusMode === 'normal' && (
          <div
            ref={resizeRef}
            onMouseDown={handleMouseDown}
            className="absolute left-0 top-0 bottom-0 w-1 bg-tem-dark-3 hover:bg-tem-accent cursor-col-resize z-10 transition-colors group"
            style={{ transform: 'translateX(-50%)' }}
          >
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-8 bg-tem-accent/0 group-hover:bg-tem-accent rounded-full transition-colors" />
          </div>
        )}

        <aside
          ref={panelRef}
          className="h-full max-h-[calc(100vh-56px-48px)] bg-tem-dark-2 border-l border-tem-dark-3 flex flex-col flex-shrink-0 w-full"
        >
        {/* Header */}
        <div className="p-4 border-b border-tem-dark-3">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-lg font-semibold text-white">Chat</h3>
              <p className="text-xs text-tem-neutral-muted mt-0.5">
                Operator Console
              </p>
            </div>
            <button
              onClick={handleCollapse}
              className="p-1.5 rounded-lg hover:bg-tem-dark-3 text-tem-neutral-muted hover:text-white transition-colors"
              aria-label="Collapse chat"
            >
              <span className="text-lg">−</span>
            </button>
          </div>

          {/* Focus Mode Buttons */}
          <div className="flex gap-1 mt-2">
            <button
              onClick={() => handleFocusModeChange('normal')}
              className={`px-2 py-1 text-xs font-medium rounded transition-colors ${
                focusMode === 'normal'
                  ? 'bg-tem-accent text-tem-dark-1'
                  : 'bg-tem-dark-3 text-tem-neutral-muted hover:text-white'
              }`}
            >
              Normal
            </button>
            <button
              onClick={() => handleFocusModeChange('chat-focus')}
              className={`px-2 py-1 text-xs font-medium rounded transition-colors ${
                focusMode === 'chat-focus'
                  ? 'bg-tem-accent text-tem-dark-1'
                  : 'bg-tem-dark-3 text-tem-neutral-muted hover:text-white'
              }`}
            >
              Chat Focus
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.type === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-[85%] rounded-lg p-3 ${
                  message.type === 'user'
                    ? 'bg-tem-accent text-tem-dark-1'
                    : message.type === 'agent'
                    ? 'bg-tem-dark-3 text-white border border-tem-accent/20'
                    : 'bg-tem-accent-deep/30 text-tem-neutral-muted border border-tem-accent/20'
                }`}
              >
                <div className="text-sm leading-relaxed">{message.content}</div>
                {message.actionDraft && (
                  <div className="mt-2 pt-2 border-t border-tem-accent/20">
                    <div className="text-xs font-mono text-tem-accent font-semibold">
                      {message.actionDraft.type}
                    </div>
                    <div className="text-xs mt-1 text-tem-neutral-muted">
                      {message.actionDraft.details}
                    </div>
                  </div>
                )}
                <div className="text-xs mt-1.5 opacity-60 font-mono">
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-tem-dark-3 bg-tem-dark-2">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Draft an action or ask a question…"
              className="flex-1 px-4 py-2.5 bg-tem-dark-3 border border-tem-dark-3 rounded-lg text-white placeholder-tem-neutral-muted focus:outline-none focus:border-tem-accent/50 text-sm font-sans"
            />
            <button
              onClick={handleSend}
              className="px-4 py-2.5 bg-tem-accent text-tem-dark-1 font-semibold rounded-lg hover:bg-tem-accent-soft transition-colors text-sm shadow-tem-glow/50"
            >
              Send
            </button>
          </div>
          <p className="text-xs text-tem-neutral-muted mt-2 font-mono">
            All actions are drafted here. Confirm in chat to execute.
          </p>
        </div>
      </aside>
    </div>

    {/* Floating chat button when collapsed */}
    {showFloatingButton && (
      <button
        onClick={handleRestoreChat}
        className="fixed right-4 bottom-4 w-14 h-14 bg-tem-accent text-tem-dark-1 rounded-full shadow-tem-glow hover:bg-tem-accent-soft transition-all duration-200 flex items-center justify-center z-50"
        aria-label="Open chat"
      >
        <span className="text-2xl">💬</span>
      </button>
    )}
    </>
  );
}
