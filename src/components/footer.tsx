import { Instagram, Send } from 'lucide-react';
import { Button } from './ui/button';

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto py-8 px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="flex gap-4">
            <Button asChild variant="ghost" size="icon" className="text-background hover:bg-primary/50 hover:text-background">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon" className="text-background hover:bg-primary/50 hover:text-background">
              <a href="https://wa.me/5511000000000" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <Send className="h-5 w-5" />
              </a>
            </Button>
          </div>
          <p className="text-sm italic text-muted-foreground max-w-sm">
            “Quem olha para fora, sonha; quem olha para dentro, desperta.” — Carl Jung
          </p>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Dr. Fábio Araújo – Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
