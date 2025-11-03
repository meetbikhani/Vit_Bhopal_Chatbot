import vitLogo from "@/assets/choti-vit.png";

const ChatHeader = () => {
  return (
    <div className="bg-secondary text-primary-foreground p-4 flex items-center gap-3 border-b border-primary/80 ">
      <img 
        src={vitLogo} 
        alt="VIT Bhopal Logo" 
        className=" w-24 object-contain bg-transparent p-1"
      />
      <div>
        <h3 className="font-semibold text-lg text-primary ">VIT Bhopal Assistant</h3>
        <p className="text-xs text-primary">Always here to help</p>
      </div>
    </div>
  );
};

export default ChatHeader;
