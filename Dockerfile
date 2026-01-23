# Use Node.js version 20 as the base image
FROM node:20

# Set the working directory inside the container to /my-routing-app
WORKDIR /my-routing-app

# Copy package.json and package-lock.json (if it exists) to the working directory
COPY package*.json ./

# Install all dependencies defined in package.json
RUN npm install

# Copy all remaining files from the current directory to the working directory
COPY . .

# Expose port 5173 which is the default Vite dev server port
EXPOSE 5173

# Start the development server with host set to 0.0.0.0 to allow external connections
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

