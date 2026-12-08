# frontend/Dockerfile
FROM node:16.0.0 AS build

WORKDIR /app
COPY package*.json ./
RUN npm install --force
COPY . .
# Build the React application
RUN npm run build

# Step 2: Serve the React application using nginx
FROM nginx:alpine

# Copy the build output to nginx's web directory
COPY --from=build /app/build /usr/share/nginx/html

# Copy custom nginx configuration if needed
# Uncomment the line below and create an nginx.conf file
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
