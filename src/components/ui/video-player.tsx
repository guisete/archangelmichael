'use client';

import React, { useEffect, useRef } from 'react';

const VideoPlayer = () => {
  const videoWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const videoWrapper = videoWrapperRef.current;
    if (videoWrapper && !videoWrapper.querySelector('script')) {
      const script = document.createElement('script');
      script.src = 'https://scripts.converteai.net/eb579881-cd3f-4188-ab9e-e6a7a2bb9f69/players/689e516094343208504f0cfd/v4/player.js';
      script.async = true;
      videoWrapper.appendChild(script);
    }
  }, []);

  return (
    <div ref={videoWrapperRef}>
      <div id="vid_689e516094343208504f0cfd" style={{margin: '0 auto', width: '100%', maxWidth: '400px'}}></div>
    </div>
  );
};

export default VideoPlayer;
