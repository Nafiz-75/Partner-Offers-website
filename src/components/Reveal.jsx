import { m as motion } from 'motion/react'

// Scroll-triggered fade/rise. Use `as` for the element, `delay` to sequence.
export default function Reveal({ children, delay = 0, y = 34, as = 'div', className = '', ...rest }) {
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </Comp>
  )
}
