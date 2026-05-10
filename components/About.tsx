'use client'

import { ABOUT_SECTION } from '@/lib/constants'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

function CounterStat({ stat }: { stat: (typeof ABOUT_SECTION.stats)[0] }) {
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center gap-3"
    >
      <div className="text-4xl sm:text-5xl font-bold text-blue-900">
        {inView && <CountingNumber to={stat.number} duration={2} />}
        <span>{stat.suffix}</span>
      </div>
      <p className="text-gray-600 text-center font-medium">{stat.label}</p>
    </motion.div>
  )
}

function CountingNumber({ to, duration }: { to: number; duration: number }) {
  const [count, setCount] = React.useState(0)

  React.useEffect(() => {
    const start = Date.now()
    const timer = setInterval(() => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / (duration * 1000), 1)
      setCount(Math.floor(progress * to))
      if (progress === 1) {
        clearInterval(timer)
      }
    }, 50)

    return () => clearInterval(timer)
  }, [to, duration])

  return count.toLocaleString()
}

import * as React from 'react'

export default function About() {
  const { ref: containerRef, inView: containerInView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  return (
    <section id="about" className="py-16 sm:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0 }}
          animate={containerInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              {ABOUT_SECTION.title}
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              {ABOUT_SECTION.description}
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12">
            {ABOUT_SECTION.stats.map((stat, index) => (
              <CounterStat key={`stat-${index}`} stat={stat} />
            ))}
          </div>

          {/* Benefits Section */}
          <div className="mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={containerInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Why Choose Us?
              </h3>
              <ul className="space-y-4">
                {[
                  'Expert team with 10+ years experience',
                  'Fast 24-48 hour turnaround times',
                  'Accurate, detailed estimates',
                  'Professional formatting and presentation',
                  'Competitive pricing',
                  '100% client satisfaction guarantee',
                ].map((benefit, idx) => (
                  <li key={`benefit-${idx}`} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-900  text-white flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700 text-lg font-medium">{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={containerInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-8"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Process</h3>
              <ol className="space-y-4">
                {[
                  { step: 1, title: 'Submit Plans', desc: 'Upload your project specifications' },
                  { step: 2, title: 'Expert Review', desc: 'Our team analyzes your project' },
                  { step: 3, title: 'Quick Estimate', desc: 'Receive detailed estimates' },
                  { step: 4, title: 'Refinement', desc: 'Request adjustments as needed' },
                ].map((item) => (
                  <li key={`process-${item.step}`} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-900 text-white flex items-center justify-center font-bold">
                      {item.step}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{item.title}</p>
                      <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
