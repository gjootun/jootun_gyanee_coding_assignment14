# Stage 1: build the production version of the React app
FROM node:20-alpine AS build
# Folder inside the container
WORKDIR /jootun_gyanee_final_site
# HUSKY=0 stops the "prepare" script from setting up git hooks in the image
ENV HUSKY=0
# Copy the package files first so Docker can cache the install step
COPY package*.json .npmrc ./
# Install the exact versions from package-lock.json
RUN npm ci --legacy-peer-deps
# Copy the rest of the project and create the optimized production build
COPY . .
RUN npm run build

# Stage 2: serve the built files with nginx
FROM nginx:alpine
# The site files live in the working dir jootun_gyanee_final_site
WORKDIR /jootun_gyanee_final_site
# Copy only the finished build
COPY --from=build /jootun_gyanee_final_site/build .
# Tell nginx to listen on port 5575 and serve this folder
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 5575
# Keep nginx running in the foreground so the container stays alive
CMD ["nginx", "-g", "daemon off;"]
