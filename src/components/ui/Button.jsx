import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function Button({ href, variant = 'primary', icon, arrow = true, children, className = '', ...rest }) {
  const external = href?.startsWith('http');
  return (
    <motion.a
      href={href}
      className={`btn btn-${variant} ${className}`}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {icon}
      <span>{children}</span>
      {arrow && <ArrowUpRight className="btn-arrow" size={17} aria-hidden="true" />}
    </motion.a>
  );
}

export function SubmitButton({ variant = 'primary', icon, children, className = '', ...rest }) {
  return (
    <motion.button
      type="submit"
      className={`btn btn-${variant} ${className}`}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
      {...rest}
    >
      {icon}
      <span>{children}</span>
      <ArrowUpRight className="btn-arrow" size={17} aria-hidden="true" />
    </motion.button>
  );
}
