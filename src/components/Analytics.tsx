/** Google Analytics 4. Production only, and not loaded for visitors whose browser asks not to be tracked. */
export const GA_ID = "G-NVF68WRBLV";

const loader = `(function(){try{if(navigator.globalPrivacyControl||navigator.doNotTrack==="1")return}catch(e){}
var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}";document.head.appendChild(s);
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag("js",new Date());gtag("config","${GA_ID}")})()`;

export default function Analytics() {
  if (process.env.NODE_ENV !== "production") return null;
  return <script dangerouslySetInnerHTML={{ __html: loader }} />;
}
