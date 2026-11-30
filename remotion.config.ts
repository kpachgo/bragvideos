import { Config } from "@remotion/cli/config";

Config.setEntryPoint("estudio/index.jsx");
// Enlaces a las carpetas work/ de cada proyecto (no copias: frames/ y rec/ pesan cientos de MB)
Config.setPublicDir("estudio/public");
Config.setOverwriteOutput(true);

// Máxima calidad de render: las mismas opciones que RemotionVid
Config.setVideoImageFormat("png"); // cuadros sin compresión (jpeg perdía calidad antes de codificar)
Config.setCodec("h264");
Config.setCrf(10); // calidad visualmente sin pérdida (por defecto 18). Más bajo infla el bitrate y algunos reproductores fallan
Config.setX264Preset("slow"); // veryslow subía el nivel H.264 a 6.0 y TVs/reproductores mostraban bloques
Config.setColorSpace("bt709"); // colores correctos en teléfonos y redes
Config.setScale(4 / 3); // 2K: 1920x1080 se exporta a 2560x1440 (el texto se dibuja nítido, no se estira)
Config.setChromiumOpenGlRenderer("angle"); // usa la tarjeta gráfica para dibujar (degradados, desenfoques)
