import { motion } from 'framer-motion';
import { FaCheck } from 'react-icons/fa';

export const FeatureItem = ({ text, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className="flex items-center gap-3 rounded-xl border border-border-main bg-bg-elevated p-3"
    >
      <FaCheck className="flex-shrink-0 text-sm text-brand-success" />
      <span className="text-sm text-text-muted">{text}</span>
    </motion.div>
  );
};