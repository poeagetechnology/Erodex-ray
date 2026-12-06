import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { whatsappUrl } from '../utils/whatsapp';

export default function MobileCta() {
  return (
    <div className="mobile-cta">
      <a className="mobile-cta-book" href="#appointment">Book an X-Ray <ArrowUpRight size={17} aria-hidden="true" /></a>
      <a className="mobile-cta-wa" href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Chat with Erode X-Ray on WhatsApp">
        <MessageCircle size={21} aria-hidden="true" />
      </a>
    </div>
  );
}
