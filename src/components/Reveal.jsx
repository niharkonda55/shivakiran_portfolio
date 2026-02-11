import { motion, useReducedMotion } from 'framer-motion'

/**
 * Subtle, academic-feeling reveal animation.
 * Uses "whileInView" so content animates on scroll (not all at once on load).
 */
const Reveal = ({
  children,
  className = '',
  as = 'div',
  delay = 0,
  y = 14,
  once = true,
}) => {
  const reduceMotion = useReducedMotion()
  const Component = motion[as] ?? motion.div

  if (reduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration: 0.55, ease: 'easeOut', delay }}
    >
      {children}
    </Component>
  )
}

export default Reveal


