
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const isVercel = Boolean(process.env.VERCEL);

export default defineConfig({
  vite: {
    server: {
      allowedHosts: ["midnight-luxury-shop.onrender.com"],
    },
  },

  tanstackStart: {
    server: { entry: "server" },
  },

  nitro: isVercel
    ? { preset: "vercel" }
    : true,
});
