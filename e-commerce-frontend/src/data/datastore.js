let productsData = []; // Global variable to store products data

// Function to set the products data
export function setProductsData(data) {
  productsData = data;
  console.log(productsData,"from data store")
}

// Function to get the products data
export function getProductsData() {
    console.log("get product daata is called")
  return productsData;
}
