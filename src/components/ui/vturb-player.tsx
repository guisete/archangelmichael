
'use client';

import { useEffect, useRef } from 'react';

export function VturbPlayer() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current && containerRef.current.children.length === 0) {
      const script = document.createElement("script");
      script.src = "https://scripts.converteai.net/lib/js/smartplayer-wc/v4/sdk.js";
      script.async = true;
      
      const iframeContainer = document.createElement("div");
      iframeContainer.id = "ifr_689e516094343208504f0cfd_wrapper";
      iframeContainer.style.margin = "0 auto";
      iframeContainer.style.width = "100%";
      iframeContainer.style.maxWidth = "400px";

      const aspectContainer = document.createElement("div");
      aspectContainer.style.position = "relative";
      aspectContainer.style.padding = "177.77777777777777% 0 0 0";

      const iframe = document.createElement("iframe");
      iframe.id = "ifr_689e516094343208504f0cfd";
      iframe.src = "about:blank";
      iframe.style.position = "absolute";
      iframe.style.top = "0";
      iframe.style.left = "0";
      iframe.style.width = "100%";
      iframe.style.height = "100%";
      iframe.setAttribute("frameborder", "0");
      iframe.setAttribute("allowfullscreen", "true");
      iframe.setAttribute("referrerpolicy", "origin");
      iframe.onload = () => {
        iframe.onload = null;
        iframe.src = `https://scripts.converteai.net/eb579881-cd3f-4188-ab9e-e6a7a2bb9f69/players/689e516094343208504f0cfd/v4/embed.html?vl=${encodeURIComponent(location.href)}`;
      };
      
      aspectContainer.appendChild(iframe);
      iframeContainer.appendChild(aspectContainer);
      
      containerRef.current.appendChild(script);
      containerRef.current.appendChild(iframeContainer);
    }
  }, []);

  return <div ref={containerRef} className="my-2 w-full max-w-md"></div>;
}
