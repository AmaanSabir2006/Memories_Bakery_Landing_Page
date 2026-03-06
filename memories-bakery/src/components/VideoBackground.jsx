import React from "react";

const VideoBackground = () => {
  return (
    <video
      className="absolute top-0 left-0 w-full h-full object-cover"
      autoPlay
      loop
      muted
      playsInline
    >
      {/* Free bakery video from Pexels */}
      <source
        src="https://player.vimeo.com/external/371433846.sd.mp4?s=2daa1b76c3f4b000cb0b0109d72b2dc2ee3e78e5&profile_id=164&oauth2_token_id=57447761"
        type="video/mp4"
      />
      {/* Fallback image */}
      <img
        src="https://images.pexels.com/photos/205961/pexels-photo-205961.jpeg"
        alt="Bakery background"
        className="w-full h-full object-cover"
      />
    </video>
  );
};

export default VideoBackground;