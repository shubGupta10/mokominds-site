import { Mail, Phone, Globe, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";


export function ContactDetails() {
  return (
    <div className="flex flex-col h-full gap-16 lg:gap-24">
      
      {/* Contact Info */}
      <div className="flex flex-col gap-10">
        <h2 className="text-2xl font-medium tracking-tight text-foreground">
          Other Ways to Connect
        </h2>
        
        <div className="flex flex-col gap-6">
          <a href="mailto:info@mokominds.com" className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors group">
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary group-hover:text-primary transition-colors">
              <Mail className="w-5 h-5" />
            </div>
            <span className="text-lg font-medium">info@mokominds.com</span>
          </a>
          
          <a href="tel:+919035698283" className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors group">
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary group-hover:text-primary transition-colors">
              <Phone className="w-5 h-5" />
            </div>
            <span className="text-lg font-medium">+91 90356 98283, +91 86606 14415</span>
          </a>

          <a href="https://mokominds.com" className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors group">
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary group-hover:text-primary transition-colors">
              <Globe className="w-5 h-5" />
            </div>
            <span className="text-lg font-medium">mokominds.com</span>
          </a>
        </div>

        <div className="pt-4 border-t border-border">
          <Button variant="outline" className="w-full sm:w-auto flex items-center justify-center gap-2 h-12 text-base px-6">
            <MessageCircle className="w-5 h-5 text-[#25D366]" />
            <span>Chat on WhatsApp</span>
          </Button>
        </div>
      </div>



    </div>
  );
}
