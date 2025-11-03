import { Button } from "@/components/ui/button";
import { GraduationCap, BookOpen, Phone, Sparkles } from "lucide-react";

interface QuickRepliesProps {
  onQuickReply: (reply: string) => void;
}

const QuickReplies = ({ onQuickReply }: QuickRepliesProps) => {
  const quickReplies = [
    { icon: GraduationCap, text: "Admissions", query: "What is the admission process?" },
    { icon: BookOpen, text: "Courses", query: "What courses are available?" },
    { icon: Phone, text: "Contact", query: "How can I contact you?" },
    { icon: Sparkles, text: "Campus Life", query: "Tell me about campus life" },
  ];

  return (
    <div className="flex justify-center">

      <div className="px-4 pb-3 border-t border-border bg-card w-full max-w-4xl">
        <p className="text-xs text-muted-foreground mb-2 mt-2">Quick actions:</p>
        <div className="grid grid-cols-2 gap-2">
          {quickReplies.map((reply) => (
            <Button
              key={reply.text}
              variant="outline"
              size="sm"
              onClick={() => onQuickReply(reply.query)}
              className="justify-start gap-2 text-xs h-auto py-2 hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all"
            >
              <reply.icon className="h-3 w-3" />
              {reply.text}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickReplies;
