import React from 'react'
import { motion } from 'motion/react'

const App = () => {
  return (
    <div>
      {/* <motion.div 
      className='box'
      animate={{
        //x:500,
        x:[0, 500, 500, 0, 0], //this will make the box to move in a sequence of x positions
        y:[0, 0, 200, 200, 0], //this will make the box to move in a sequence of y positions
        rotate:[0, 90, 180, 270, 360],
        // rotate:360,
      }}
      transition={{
        duration:3,
        delay:1,
        repeat:2,  //this will make the box animation to perform 3 times in total, cuz 1st time is the initial animation and then it will repeat 2 more times
        ease:'easeInOut',
      }}
      ></motion.div> */}

        //Bouncy animation
      <motion.div className="circle"
        animate={{
          y:[0, 300,200,300,250,300], //this will make the circle to move up and down
        }}  
        transition={{
          times:[0, 0.2, 0.4, 0.6, 0.8, 1], //this will define the timing of each keyframe in the animation
          
          duration:1,
          delay:0.5,
          ease:'easeInOut',
        }}
      ></motion.div>


    </div>
  )
}

export default App
