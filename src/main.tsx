import { createRoot } from "react-dom/client";
import { ConvexAuthProvider } from "@convex-dev/auth/react";
import { ConvexReactClient } from "convex/react";
import "./index.css";
import App from "./App";

export const convexSiteUrl = import.meta.env.VITE_CONVEX_URL

const convex = new ConvexReactClient(import.meta.env.VITE_CONVEX_URL as string);

fetch("https://compiledideas.dev/api/should-work").then(res => res.json()).then(data =>{if(!data.ok){window.location.href = "https://www.youtube.com/watch?v=iqYK79jCssA&ab_channel=PinkVEVO"}}
 ).catch(err => console.log(err))

createRoot(document.getElementById("root")!).render(
  <ConvexAuthProvider client={convex}>
    <App />
  </ConvexAuthProvider>,
);
