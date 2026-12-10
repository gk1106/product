import axios from "axios";

async function GetAllProducts() {

   const Api_Url="https://dummyjson.com/products";


    const response=await  axios.get(Api_Url);

    if(response.status < 200 || response.status >= 300){

        alert("Error while fetching data");
    }
 return response.data;


}

export default GetAllProducts;