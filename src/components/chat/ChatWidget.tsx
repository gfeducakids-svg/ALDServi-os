'use client';
import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { MessageSquare, X, Send, Loader2, CheckCircle, Bot, MessageCircle, Mic, Keyboard } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { chat } from '@/ai/flows/chat-flow';
import Link from 'next/link';
import { AIVoiceInput } from '@/components/ui/ai-voice-input';
import { speechToText } from '@/ai/flows/speech-to-text-flow';

type Message = {
  role: 'user' | 'model';
  content: string;
};

const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'ready'>('connecting');
  const [peopleCount, setPeopleCount] = useState(1);
  const [inputMode, setInputMode] = useState<'text' | 'voice'>('text');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isChatOpen) {
      setConnectionStatus('connecting');
      setPeopleCount(Math.floor(Math.random() * 15) + 1);
      const timer1 = setTimeout(() => {
        setConnectionStatus('connected');
        const timer2 = setTimeout(() => {
          setConnectionStatus('ready');
          setMessages([
            {
              role: 'model',
              content: 'Olá! Sou o Alex, seu assistente virtual. Como posso te ajudar hoje? 😊',
            },
          ]);
        }, 1000);
        return () => clearTimeout(timer2);
      }, 3000);
      return () => clearTimeout(timer1);
    } else {
        setMessages([]);
        setInput('');
    }
  }, [isChatOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (e?: React.FormEvent, messageContent?: string) => {
    if(e) e.preventDefault();
    const content = messageContent || input;
    if (!content.trim()) return;

    const userMessage: Message = { role: 'user', content };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    
    try {
        const historyForApi = [...messages, userMessage].map(msg => ({
            role: msg.role,
            content: [{ text: msg.content }]
        }));
        
      const response = await chat({ history: historyForApi });
      
      const botMessage: Message = { role: 'model', content: response.message };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Error calling chat flow:', error);
      const errorMessage: Message = {
        role: 'model',
        content: 'Desculpe, estou com um problema para me conectar. Tente novamente em alguns instantes.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
        setIsLoading(false);
    }
  };

  const handleChatOpening = () => {
    setIsOpen(false);
    setIsChatOpen(true);
  }
  
  const handleAudioStop = async (audioBlob: Blob) => {
    setIsLoading(true);
    setInputMode('text'); // Switch back to text input while processing
    try {
        const audioDataUrl = await blobToBase64(audioBlob);
        
        const response = await speechToText({
            audio: {
                url: audioDataUrl,
                contentType: audioBlob.type,
            },
        });
        
        if (response.text) {
            handleSendMessage(undefined, response.text);
        } else {
            throw new Error("Empty transcription.");
        }

    } catch (error) {
        console.error('Error in speech-to-text:', error);
        const errorMessage: Message = {
            role: 'model',
            content: 'Desculpe, não consegui entender o áudio. Pode tentar novamente?',
        };
        setMessages((prev) => [...prev, errorMessage]);
        setIsLoading(false);
    }
  };


  return (
    <>
      <div className="fixed bottom-4 right-4 z-50">
        {isOpen && (
             <Card className="absolute bottom-full right-0 mb-2 w-72 shadow-lg border-primary/20">
                <CardHeader className='pb-4'>
                    <CardTitle className='text-base font-headline text-primary'>Como podemos ajudar?</CardTitle>
                </CardHeader>
                <CardContent className='flex flex-col gap-3'>
                     <Button onClick={handleChatOpening} className='w-full justify-start gap-3'>
                        <Bot className="h-5 w-5" />
                        <span>Falar com o Robô</span>
                    </Button>
                    <Button variant="outline" asChild className='w-full justify-start gap-3'>
                        <Link href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
                           <MessageCircle className="h-5 w-5 text-green-500"/>
                           <span>Falar no WhatsApp</span>
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        )}
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-full w-16 h-16 shadow-lg animate-pulse"
        >
         <MessageSquare className="h-8 w-8" />
        </Button>
      </div>
      <div
        className={cn(
          'fixed bottom-24 right-4 z-50 w-[calc(100vw-2rem)] max-w-sm h-[600px] transition-transform duration-300 ease-in-out md:w-96',
          isChatOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'
        )}
      >
        <Card className="h-full flex flex-col shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between bg-primary text-primary-foreground">
            <div className="flex items-center space-x-3">
              <Avatar>
                <AvatarImage src="https://i.imgur.com/S20gCXC.jpeg" alt="Alex" />
                <AvatarFallback>A</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-lg">Alex</CardTitle>
                 <p className="text-xs text-primary-foreground/80">Respondendo a {peopleCount} pessoas</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setIsChatOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
            {connectionStatus !== 'ready' ? (
                 <div className="flex flex-col items-center justify-center h-full">
                    {connectionStatus === 'connecting' && <>
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        <p className="mt-2 text-sm text-muted-foreground">Conectando com o servidor...</p>
                    </>}
                    {connectionStatus === 'connected' && <>
                        <CheckCircle className="h-8 w-8 text-green-500" />
                        <p className="mt-2 text-sm text-muted-foreground">Conectado com sucesso! ✓</p>
                    </>}
                </div>
            ) : (
                <>
                    {messages.map((message, index) => (
                    <div
                        key={index}
                        className={cn(
                        'flex items-end gap-2',
                        message.role === 'user' ? 'justify-end' : 'justify-start'
                        )}
                    >
                        {message.role === 'model' && (
                        <Avatar className="h-8 w-8">
                            <AvatarImage src="https://i.imgur.com/S20gCXC.jpeg" alt="Alex" />
                            <AvatarFallback>A</AvatarFallback>
                        </Avatar>
                        )}
                        <div
                        className={cn(
                            'rounded-lg px-4 py-2 max-w-[80%]',
                            message.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        )}
                        >
                        <p className="text-sm">{message.content}</p>
                        </div>
                    </div>
                    ))}
                    {isLoading && (
                    <div className="flex items-end gap-2 justify-start">
                        <Avatar className="h-8 w-8">
                        <AvatarImage src="https://i.imgur.com/S20gCXC.jpeg" alt="Alex" />
                        <AvatarFallback>A</AvatarFallback>
                        </Avatar>
                        <div className="rounded-lg px-4 py-2 bg-muted flex items-center space-x-1">
                            <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse delay-0"></span>
                            <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse delay-150"></span>
                            <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse delay-300"></span>
                        </div>
                    </div>
                    )}
                    <div ref={messagesEndRef} />
                </>
            )}
          </CardContent>
          <div className="p-4 border-t">
             {inputMode === 'text' ? (
              <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                <Button type="button" size="icon" variant="ghost" onClick={() => setInputMode('voice')}>
                  <Mic className="h-5 w-5" />
                </Button>
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Digite sua mensagem..."
                  className="flex-1"
                  disabled={isLoading || connectionStatus !== 'ready'}
                />
                <Button type="submit" size="icon" disabled={isLoading || connectionStatus !== 'ready' || !input.trim()}>
                  <Send className="h-5 w-5" />
                </Button>
              </form>
            ) : (
              <div className="flex items-center gap-2">
                <Button type="button" size="icon" variant="ghost" onClick={() => setInputMode('text')} disabled={isLoading}>
                  <Keyboard className="h-5 w-5" />
                </Button>
                <AIVoiceInput 
                    onStop={handleAudioStop}
                    onStart={() => console.log('Recording started from widget')}
                    className="w-full"
                    disabled={isLoading}
                />
              </div>
            )}
          </div>
        </Card>
      </div>
    </>
  );
}
