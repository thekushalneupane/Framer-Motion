import React from 'react'
import { motion } from 'motion/react'

const App = () => {
  return (
    <div>
      <motion.div 
      className='box'
      animate={{
        x:350,
        rotate:360,
        scale:0.7,
      }}
      transition={{
        duration:2,
        delay:1,

      }}
      >

      </motion.div>
    </div>
  )
}

export default App
