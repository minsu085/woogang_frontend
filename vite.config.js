import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from "node:url"
const serverAPI = "http://localhost:8090"
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue()
  ],
  resolve: {
    alias: {
      inferno: "inferno/dist/index.esm.js",
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  base: '/',            // 배포 경로 설정 (Vue Router의 base 옵션과 일치해야 함)
  build: {
    mode: 'development',
    outDir: 'dist',       // 빌드된 파일이 생성될 디렉토리 경로
    assetsDir: 'assets',  // 정적 파일이 생성될 디렉토리 경로 (기본값은 빌드 디렉토리 안에 'assets')
    manifest: true,       // manifest 파일 생성 여부
    minify: true,         // 코드 압축 여부
    sourcemap: false,     // 소스맵 파일 생성 여부
    chunkSizeWarningLimit: 5000
  },
  server: {
    host: true,
    proxy: {
      "^/cms/user": {
        target: serverAPI,
        changeOrigin: true,
        secure: false,
        ws: true,
        onProxyReq: (proxyReq, req, res) => {
          proxyReq.setHeader('X-Real-IP', req.ip); // 클라이언트의 실제 IP 주소 설정
        }
      },
      "^/cms/base": {
        target: serverAPI,
        changeOrigin: true,
        secure: false,
        ws: true,
        onProxyReq: (proxyReq, req, res) => {
          proxyReq.setHeader('X-Real-IP', req.ip); // 클라이언트의 실제 IP 주소 설정
        }
      },
      "^/igns/auth": {
        target: serverAPI,
        changeOrigin: true,
        secure: false,
        ws: true,
        onProxyReq: (proxyReq, req, res) => {
          proxyReq.setHeader('X-Real-IP', req.ip); // 클라이언트의 실제 IP 주소 설정
        }
      },
      "^/base": {
        target: serverAPI,
        changeOrigin: true,
        secure: false,
        ws: true,
        onProxyReq: (proxyReq, req, res) => {
          proxyReq.setHeader('X-Real-IP', req.ip); // 클라이언트의 실제 IP 주소 설정
        }
      },
    },
  },
})

