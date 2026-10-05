import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

const variants = {
  open: {
    height: 'auto',
    opacity: 1,
    transition: { height: { duration: 0.4, ease: EASE }, opacity: { duration: 0.25, ease: 'linear' } },
  },
  closed: {
    height: 0,
    opacity: 0,
    transition: { height: { duration: 0.3, ease: EASE }, opacity: { duration: 0.15, ease: 'linear' } },
  },
};

// Accordion panel whose content always stays in the DOM, so it is part of the
// prerendered HTML that search engines and AI crawlers read. `inert` keeps the
// collapsed content out of the tab order and the accessibility tree.
const Collapsible = ({ isOpen, id, labelledBy, children }) => (
  <motion.div
    id={id}
    role="region"
    aria-labelledby={labelledBy}
    className="overflow-hidden"
    initial={false}
    animate={isOpen ? 'open' : 'closed'}
    variants={variants}
    inert={isOpen ? undefined : ''}
  >
    {children}
  </motion.div>
);

Collapsible.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  id: PropTypes.string.isRequired,
  labelledBy: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

export default Collapsible;
