"use client";

import { useEffect } from "react";

export default function StoreRedirect() {
  useEffect(() => {
    const ua = navigator.userAgent;

    const isAndroid = /Android/i.test(ua);
    const isIOS = /iPhone|iPad|iPod/i.test(ua);

    if (isAndroid) {
      window.location.replace(
        "https://play.google.com/store/apps/details?id=com.lafabricausa.app"
      );
    } else if (isIOS) {
      window.location.replace(
        "https://apps.apple.com/us/app/la-fabrica-usa/id6801368146"
      );
    }
  }, []);

  return null;
}
