import { Head, Html, Main, NextScript } from "next/document";

// Runs before first paint so a saved dark theme does not flash light.
const applyTheme = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

export default function Document() {
  return (
    <Html>
      <Head />
      <body>
        <script dangerouslySetInnerHTML={{ __html: applyTheme }} />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
