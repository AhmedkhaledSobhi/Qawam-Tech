import React, { useEffect } from "react";
import './App.css'

import { useTranslation } from 'react-i18next';
import configService from './helpers/config';
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import Route from "./Routes";

function App() {
  const { i18n } = useTranslation();
  // Only log in development environment
  if (import.meta.env.DEV) {
    console.log("Current mode:", import.meta.env.MODE);
    console.log(
      "GTM enabled:",
      configService.loaded ? configService.gtmEnabled : "Config not loaded yet"
    );
  }
  useEffect(() => {
    document.body.dir = i18n.dir();
    document.documentElement.lang = i18n.dir() == "ltr" ? "en" : "ar";
    document.documentElement.dir = i18n.dir();
  }, [i18n.dir]);

  /**
   * Initialize and control the ElevenLabs AI chat widgets
   *
   * This effect handles:
   * 1. Checking if ElevenLabs feature is enabled via environment variable
   * 2. Displaying the correct language widget based on current language direction
   * 3. Toggling visibility between Arabic/English widgets based on RTL/LTR mode
  */
  useEffect(() => {
    if (configService.showElevenlabs === true) {
      const widgetAr = document.getElementById("elevenlabs-widget-ar");
      const widgetEn = document.getElementById("elevenlabs-widget-en");

      if (widgetAr && widgetEn) {
        const isRtl = i18n.dir() === "rtl";

        // Show Arabic widget when RTL, English widget when LTR
        widgetAr.style.display = isRtl ? "block" : "none";
        widgetEn.style.display = isRtl ? "none" : "block";
      }
    }
  }, [i18n.dir]);
  return (
    <React.Fragment>
      <ToastContainer />
      <Route />      
      
    </React.Fragment>
  )
}

export default App
