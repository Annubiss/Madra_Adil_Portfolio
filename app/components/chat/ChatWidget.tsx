import { MessageCircle, SendHorizontal, X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useSiteText } from "~/lib/language";

export function ChatWidget() {
    const [isChatOpen, setIsChatOpen] = useState<boolean>(false)

    const text = useSiteText()
    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            <div
                inert={!isChatOpen}
                className={`w-80 max-w-[calc(100vw-3rem)] bg-surface text-foreground flex flex-col overflow-hidden rounded-t-2xl border-x border-t " +
                    "transition-[height,border-color] duration-200 ${isChatOpen ? "h-100 border-line delay-300" : "h-0 border-transparent"}`
                }
            >
                <div
                    className="flex justify-between h-12 px-4 items-center border-b border-line shrink-0"
                >
                    
                    <h2>{text.chatTitle}</h2>
                    <button
                        type="button"
                        aria-label={text.chatClose}
                        onClick={() => setIsChatOpen(false)}
                    >
                        <X />
                    </button>
                    
                </div>
                 <div
                className="flex-1"
            >

            </div>
            </div>
           
            
                
            <div className={"h-14 overflow-hidden transition-[width,border-radius,background-color] duration-300  relative " + 
                `${isChatOpen ? "bg-surface w-80 max-w-[calc(100vw-3rem)] rounded-t-none rounded-b-2xl border-t border-line" 
                    : "w-14 rounded-[28px] bg-accent delay-300"}`}
            >
                <button
                type="button"
                aria-expanded={isChatOpen}
                aria-label={text.chatOpen}
                onClick={() => setIsChatOpen(!isChatOpen)}
                className={"absolute inset-0 flex items-center justify-center text-accent-foreground transition-opacity duration-200 " + 
                    `${isChatOpen ? "opacity-0" : "opacity-100"}`}>
                    <MessageCircle />
                </button>

                <form className={"absolute inset-0 flex items-center gap-2 px-3 transition-opacity delay-200 " + 
                    `${isChatOpen ? "opacity-100 delay-300" : "opacity-0"}`}
                    inert={!isChatOpen}
                    onSubmit={(event) => event.preventDefault()}
                    >
                    <input 
                        placeholder={text.chatPlaceholder}
                        aria-label={text.chatPlaceholder} 
                        className={"flex-1 min-w-0 h-9 bg-background text-foreground text-sm rounded-lg border border-line px-3 outline-none " + 
                            "focus-visible:border-accent"
                        }
                    />
                    <button 
                        type="submit"
                        aria-label={text.chatSend}
                        className="size-9 bg-accent text-accent-foreground rounded-lg flex items-center justify-center shrink-0"
                    >
                        <SendHorizontal />
                    </button>
                </form>
            </div>
        </div>
    )
}