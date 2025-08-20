import { motion } from "framer-motion";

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

const CardWithText = ({ image, text }) => (
  <motion.div
    className="relative flex items-center justify-center flex-col md:flex-row gap-8 py-32 max-w-6xl mx-auto"
    initial="offscreen"
    whileInView="onscreen"
    viewport={{ once: false, amount: 0.2 }}
    variants={cardVariants}
  >
    {/* Image Side */}
    <div className="w-[300px] h-[450px] rounded-2xl shadow-xl overflow-hidden bg-white">
      <img src={image} alt="card" className="w-full h-full object-cover" />
    </div>

    {/* Text Side */}
    <div className="text-left max-w-md text-white">
      <h2 className="text-3xl font-bold mb-4 text-black">Card Title</h2>
      <p className="text-lg text-black">{text}</p>
    </div>
  </motion.div>
);

const images = [
  "/logo.png",
  "/logo.png",
  "/logo.png",
  "/logo.png",
];

const texts = [
  "This is the first card description. You can write anything here.",
  "Second card info goes here. It's fully customizable.",
  "Third card message shown here beside the image.",
  "Final card with some sample placeholder content.",
];

const backgroundImages = [
  "/bg1.mp4",
  "/bg.jpg",
  "/bg.jpg",
  "/bg.jpg",
];

export default function Envelope() {
  return (
    <div className="w-full">
      {backgroundImages.map((bg, index) => (
        <section
          key={index}
          className="relative min-h-screen flex items-center justify-center"
        >
          {/* Background */}
          {index === 0 ? (
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute w-full min-h-screen"
            >
              <source src={backgroundImages[index]} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          ) : (
            <div
              className="absolute w-full h-full bg-cover bg-center bg-no-repeat z-[-1]"
              style={{ backgroundImage: `url(${backgroundImages[index]})` }}
            />
          )}

          {/* Only show CardWithText if index is not 0 */}
          {index !== 0 && (
            <CardWithText image={images[index]} text={texts[index]} />
          )}
        </section>
      ))}
    </div>
  );
}
