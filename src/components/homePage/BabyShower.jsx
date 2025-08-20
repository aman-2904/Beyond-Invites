import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay, faPause } from "@fortawesome/free-solid-svg-icons";



const cardVariants = {
  offscreen: {
    y: 100,
    opacity: 0,
  },
  onscreen: {
    y: 0,
    opacity: 1,
    rotate: 0,
    transition: {
      type: "spring",
      bounce: 0.4,
      duration: 0.8,
    },
  },
};

const BabyShower = () => {
  const background = "/babySbg.mp4";
  const cardImage = "/babycard.jpg";
  const musicSrc = "/song2.mp3";
  const text = (
  <>
    Let's celebrate the welcoming <br/>of your bundle of joy <br />with<br/>
    <span className="font-semibold text-4xl font-[MyCustomFont] transform transition duration-300 ease-in-out text-transparent bg-clip-text bg-gradient-to-r from-[#dca751] to-[#c7944c]">Beyond Invite</span>
    <br />Get your customised Invites <br/><br/><a href="#" className="hover:-translate-y-2 transform transition duration-300 ease-in-out bg-gradient-to-r from-[#dca751] to-[#c7944c] py-1 px-3 rounded-full text-white">Now</a>
  </>
);


  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showCursor, setShowCursor] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const handleTogglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const handleMouseMove = (e) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <section className="relative w-full md:h-full min-h-screen overflow-hidden flex items-center justify-center">
      {/* Background */}
      {background.endsWith(".mp4") ? (
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute w-full h-full object-fill"
        >
          <source src={background} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      ) : (
        <div
          className="absolute w-full h-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${background})` }}
        />
      )}

      {/* Custom Cursor */}
      <AnimatePresence>
        {showCursor && (
          <motion.div
            className="fixed pointer-events-none z-[9999] px-4 py-2 bg-black text-white rounded-full text-sm bg-linear-to-r from-[#dca751] to-[#c7944c]"
            style={{
              top: cursorPos.y + 20,
              left: cursorPos.x + 20,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
          >
            Play the music
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content */}
      <motion.div
        className="absolute z-10 flex flex-col md:flex-row gap-8 py-20 px-6 max-w-5xl mx-auto"
        initial="offscreen"
        whileInView="onscreen"
        viewport={{ once: false, amount: 0.2 }}
        variants={cardVariants}
      >
        {/* Card Image with Play/Pause Button */}
        <div className="relative w-[341px] h-[480px] rounded-xl shadow-lg overflow-hidden bg-white">
          <img src={cardImage} alt="Card" className="w-full h-full object-cover" />

          {/* Play/Pause Button with Cursor Tracking */}
          <button
            onClick={handleTogglePlay}
            onMouseEnter={() => setShowCursor(true)}
            onMouseLeave={() => setShowCursor(false)}
            onMouseMove={handleMouseMove}
            className="absolute bottom-4 right-4 p-2 bg-black/60 text-white rounded-full hover:-translate-y-2 transform transition duration-300 ease-in-out bg-linear-to-r from-[#dca751] to-[#c7944c]"
            
          >
            <FontAwesomeIcon icon={isPlaying ? faPause : faPlay} />
          </button>

          {/* Hidden Audio */}
          <audio ref={audioRef} src={musicSrc} />
        </div>

        {/* Text Content */}
        <div className=" text-center max-w-md text-white pt-26">
          <h2 className="text-6xl font-bold mb-3 text-black font-[MyCustomFont] text-pink-300">Baby <span className="text-blue-300">Shower</span></h2><h2 className="text-3xl  mb-3 text-black ">Invite</h2>
          <p className=" text-black ">{text}</p>
        </div>
      </motion.div>
    </section>
  );
};

export default BabyShower;
