FROM node:20-alpine AS build-frontend
WORKDIR /app/e-commerce-frontend
#COPY e-commerce-frontend/package*.json ./
#RUN npm install
COPY e-commerce-frontend/ .
#RUN npm run build

# Stage 2: Build backend

WORKDIR /app/backend
COPY e-commerce-backend/package*.json ./
RUN npm install
COPY e-commerce-backend/ .
# COPY <<EOF /app/backend/startup.sh
# #!/bin/sh
# set -e

# echo "Waiting for MongoDB to be ready..."
# until node << 'JAVASCRIPT'
# const mongoose = require('mongoose');
# async function checkConnection() {
#     try {
#         await mongoose.connect('mongodb://mongodb:27017/ecommerce', {
#             serverSelectionTimeoutMS: 5000
#         });
#         console.log('MongoDB is ready!');
#         await mongoose.connection.close();
#         process.exit(0);
#     } catch (err) {
#         console.log('MongoDB is not ready - retrying...');
#         process.exit(1);
#     }
# }
# checkConnection();
# JAVASCRIPT
# do
#     echo "Retrying in 5 seconds..."
#     sleep 5
# done

# echo "Running product population script..."
# node scripts/populateProducts.js

# echo "Starting the application..."
# npm start
# EOF

# RUN chmod +x /app/backend/startup.sh
EXPOSE 5000
CMD ["node","test.js"]
