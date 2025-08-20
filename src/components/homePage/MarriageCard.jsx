function MarriageCard() {
  return (
    <section className="relative w-full min-h-screen ">
      {/* Background Video */}
      <video
        src="/bg1.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute w-full h-full object-fill"
      >
        Your browser does not support the video tag.
      </video>


    </section>
  );
}

export default MarriageCard;
