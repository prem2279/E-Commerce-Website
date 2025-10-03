
#Ec2 instance URL
http://ec2-18-117-163-254.us-east-2.compute.amazonaws.com

#EC2 IP address
18.117.163.254

## Steps to run the application locally

- Please make sure Docker is installed in your system.
- Clone the repository git clone https://github.com/ICSI518/assignment2-prem2279.git
- `cd assignment2-prem2279.git`
### frontend local changes

- `cd frontend`
- Create a .env file
- insert the following snippet in the .env file
- `REACT_APP_API_URL=/api`

### Running backend

 - `cd backend`
- Create a .env file
- insert the following snippet in the .env file
  
  MONGO_URI=mongodb://mongodb:27017/ecommerceDB
  
### Running the server
- `cd ..`
- `docker-compose up --build`

And now you can access the application on [http://localhost](http://localhost)
"# E-Commerce-Website" 
