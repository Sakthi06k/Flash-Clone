# --- Stage 1: Build the React Application ---
FROM node:20-alpine AS build

# Set the working directory
WORKDIR /app
# ----------------------------------------------------------------------------------
# Cache Point 1: If 'node:20-alpine' is already downloaded, this step is instant.

# 1. Ensure ROOT user is active for maximum privileges during installation and build
USER root
# ----------------------------------------------------------------------------------
# Cache Point 2: This instruction is a single line, so it will be cached.

# Copy package.json and package-lock.json first to cache node_modules layer
COPY package.json ./
COPY package-lock.json ./
# ----------------------------------------------------------------------------------
# Cache Point 3 & 4 (CRITICAL): The cache for the *next* step (npm install) 
# depends ONLY on the content of these two files. If they don't change, the cache holds.

# 2. Add an explicit chmod to ensure the execute bit is set for the directory
# This specifically addresses the 'Permission denied' error (Code 126) often caused by missing execute permissions on node_modules/.bin/scripts.
RUN chmod -R +x /app
# ----------------------------------------------------------------------------------
# Cache Point 5: This RUN instruction will be cached if the line hasn't changed.

# Install dependencies
RUN npm install
# ----------------------------------------------------------------------------------
# Cache Point 6 (HUGE SPEEDUP): If the 'COPY' steps above were a cache hit, this 
# entire dependency installation step is skipped, saving significant time.

# Copy the rest of the application code
COPY . .
# ----------------------------------------------------------------------------------
# Cache Break Point (LIKELY): This step copies *all* other files. If you change 
# any source code file (e.g., a React component), the file checksum changes, 
# and the cache is *broken* starting here. All subsequent steps will re-run.

# 3. Final check to ensure the build script can be executed
# If the previous chmod fails to solve the issue, this forces permissions on the executable folder:
RUN chmod +x ./node_modules/.bin/react-scripts
# ----------------------------------------------------------------------------------
# Cache Point 7: If the previous COPY was a cache hit, this RUN will also be cached.

# Build the React application (replace with your actual build command)
RUN npm run build 
# ----------------------------------------------------------------------------------
# Cache Point 8: This is the final and most resource-intensive step. It is only 
# re-executed if any step *before* it failed the cache check (most likely the 
# COPY . . step).

# --- Stage 2: Serve the Application with Nginx ---
FROM nginx:alpine
# ----------------------------------------------------------------------------------
# Cache Point 9: If 'nginx:alpine' is already downloaded, this step is instant.

# Copy the built files from the build stage to the Nginx public folder
COPY --from=build /app/build /usr/share/nginx/html
# ----------------------------------------------------------------------------------
# Cache Point 10: Since this copies the *output* of the previous stage's build, 
# this layer will be a cache hit only if the source (the /app/build directory) 
# is identical to the previous time this instruction was executed.

# Default Nginx port
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
