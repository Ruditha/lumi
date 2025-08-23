// vite.config.ts
import react from "file:///home/project/node_modules/@vitejs/plugin-react-swc/index.js";
import { defineConfig } from "file:///home/project/node_modules/vite/dist/node/index.js";
var vite_config_default = defineConfig(({ mode }) => {
  let build, esbuild, define;
  if (mode === "development") {
    build = {
      minify: false
    };
    esbuild = {
      jsxDev: true
    };
    define = {
      "process.env.NODE_ENV": '"development"',
      __DEV__: "true"
    };
  }
  return {
    plugins: [react()],
    build,
    esbuild,
    define,
    optimizeDeps: {
      exclude: ["lucide-react"]
    }
  };
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvaG9tZS9wcm9qZWN0XCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCIvaG9tZS9wcm9qZWN0L3ZpdGUuY29uZmlnLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9ob21lL3Byb2plY3Qvdml0ZS5jb25maWcudHNcIjtcbmltcG9ydCByZWFjdCBmcm9tICdAdml0ZWpzL3BsdWdpbi1yZWFjdC1zd2MnXG5pbXBvcnQgeyBkZWZpbmVDb25maWcsIFVzZXJDb25maWcgfSBmcm9tICd2aXRlJ1xuXG4vLyBodHRwczovL3ZpdGVqcy5kZXYvY29uZmlnL1xuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKCh7IG1vZGUgfSkgPT4ge1xuICBsZXQgYnVpbGQ6IFVzZXJDb25maWdbJ2J1aWxkJ10sIGVzYnVpbGQ6IFVzZXJDb25maWdbJ2VzYnVpbGQnXSwgZGVmaW5lOiBVc2VyQ29uZmlnWydkZWZpbmUnXVxuXG4gIGlmIChtb2RlID09PSAnZGV2ZWxvcG1lbnQnKSB7XG4gICAgYnVpbGQgPSB7XG4gICAgICBtaW5pZnk6IGZhbHNlLFxuICAgIH1cblxuICAgIGVzYnVpbGQgPSB7XG4gICAgICBqc3hEZXY6IHRydWUsXG4gICAgfVxuXG4gICAgZGVmaW5lID0ge1xuICAgICAgJ3Byb2Nlc3MuZW52Lk5PREVfRU5WJzogJ1wiZGV2ZWxvcG1lbnRcIicsXG4gICAgICBfX0RFVl9fOiAndHJ1ZScsXG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBwbHVnaW5zOiBbcmVhY3QoKV0sXG4gICAgYnVpbGQsXG4gICAgZXNidWlsZCxcbiAgICBkZWZpbmUsXG4gICAgb3B0aW1pemVEZXBzOiB7XG4gICAgICBleGNsdWRlOiBbJ2x1Y2lkZS1yZWFjdCddLFxuICAgIH0sXG4gIH1cbn0pXG5cbiJdLAogICJtYXBwaW5ncyI6ICI7QUFDQSxPQUFPLFdBQVc7QUFDbEIsU0FBUyxvQkFBZ0M7QUFHekMsSUFBTyxzQkFBUSxhQUFhLENBQUMsRUFBRSxLQUFLLE1BQU07QUFDeEMsTUFBSSxPQUE0QixTQUFnQztBQUVoRSxNQUFJLFNBQVMsZUFBZTtBQUMxQixZQUFRO0FBQUEsTUFDTixRQUFRO0FBQUEsSUFDVjtBQUVBLGNBQVU7QUFBQSxNQUNSLFFBQVE7QUFBQSxJQUNWO0FBRUEsYUFBUztBQUFBLE1BQ1Asd0JBQXdCO0FBQUEsTUFDeEIsU0FBUztBQUFBLElBQ1g7QUFBQSxFQUNGO0FBRUEsU0FBTztBQUFBLElBQ0wsU0FBUyxDQUFDLE1BQU0sQ0FBQztBQUFBLElBQ2pCO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBLGNBQWM7QUFBQSxNQUNaLFNBQVMsQ0FBQyxjQUFjO0FBQUEsSUFDMUI7QUFBQSxFQUNGO0FBQ0YsQ0FBQzsiLAogICJuYW1lcyI6IFtdCn0K
