
import { useEffect, useState } from 'react';
import { Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { business } from '../data/site';
import { whatsappUrl } from '../utils/whatsapp';

export default function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="desktop-floating-actions">

      {/* Back To Top Button */}
      {showBackToTop && (
        <button
          type="button"
          className="floating-action floating-back-to-top"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp size={23} strokeWidth={2} />
        </button>
      )}

      {/* Call Button */}
      <a
        href={business.phoneHref}
        className="floating-action floating-call"
        aria-label="Call Erode X-Ray"
        title={`Call ${business.phoneDisplay}`}
      >
        <Phone size={23} strokeWidth={2} />
      </a>

      {/* WhatsApp Button */}
      <a
        href={whatsappUrl()}
        className="floating-action floating-whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Erode X-Ray on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={24} strokeWidth={2} />
      </a>

    </div>
  );
}
