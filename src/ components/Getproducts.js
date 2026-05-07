import "bootstrap/dist/css/bootstrap.min.css"; //styling
import {useNavigate} from "react-router-dom"; // navigation
import axios from "axios"; //ACCESS TO API
import { useState,useEffect } from "react"; //STATE MANAGEMENT


const Getproducts = () => {
    // intialize the hooks 

    const [products, setProducts] =useState([]);
    const [loading, setLoading] = useState(""); // loading message to show loading state
    const [error, setError] = useState(""); // an error message to show w

    //hooks for navigation
    const navigate = useNavigate(); //used to specify next page to display when an event is triggered
    

    //specify  the location of our images
    const img_url = "https://liliana.alwaysdata.net/static/images/"

    //function to assist in fetching the products
    const getproducts = async() =>{
        setLoading ("Please wait, we are retrieving the products");
        // handle the exeption that
        try {
            const response = await axios.get("https://liliana.alwaysdata.net/api/get_product_details");
            console.log(response.data);
            setProducts(response.data);
            setLoading("");
        } catch (error){
            setLoading("");
            setError("There was an error!");

        }
    };

    // useEffect hook helps to assit in ensuring that get product function only runs once it also ensures that the function (getproducts) is only invoked/called / executed after the ui component that is get product has  finished loading

    // call the getproducts function 
    useEffect(() =>{
        getproducts()
    }, []);//empty array which helps the function only runs once when the get products finish to load

    return(
        <div className="row">
            <h3 className="mt-5">Available products </h3>
            <h5 className="text-primary">{loading}</h5>
            <h5 className="text-danger">{error}</h5>

            {/* map the column in this row to ensure it recreates severally to fold the products  */}
            {products.map((product)=>(
                <div className="col-md-3 justify-content-center mb-4" key = {product.id}>
                    <div className="card shadow card-margin w-100 h-100 ">
                    {/* image  */}
                        <img 
                        src ={img_url + product.product_photo}
                         alt={product.product_name}
                         className="product_img mt-4"/>

                         {/* card body  */}


                        <div className="card-body">
                            <h5 className="mt-2">{product.product_name}</h5>
                            <p className="text-muted">{product.product_description}</p>
                            <p className="text-warning"> Ksh. {product.product_cost}</p>



                            <button className="btn btn-dark mt-2 w-100" onClick={()=> navigate("/makepayment",{state : {product}}) }>Purchase now</button>
                    </div>
                </div>
            </div>

            ))}
        </div>
    );
};

export default Getproducts;