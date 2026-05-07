import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
import axios from "axios";

const Addproduct = () => {
    // initialize the hooks
    const [product_name, setProduct_name] = useState("");
    const [product_description, setProduct_description] =useState("");
    const [product_cost, setProduct_cost] = useState("");
    const [product_photo, setProduct_photo] = useState("");


    const [error,setError] =useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState("");






    return(
        <div className="row justify-content-center mt-3">
            <div className="col-md-6 card shadow p-2">
                <h4>Upload Product</h4>

                <form>
                    <input
                    type="text"
                    placeholder="product name"
                    className="form-control"
                    required
                    />
                    <br/>
                    <textarea
                    type="text"
                    placeholder="product description..."
                    className="form-control"
                    required
                    >     
                    </textarea>
                    <br/>
                    <input
                    type="number"
                    placeholder="Product cost"
                    className="form-control"
                    required
                    />
                    <br/>
                    <b>Browse or upload product image</b>
                    <input
                    type="file"
                    placeholder="Product photo"
                    className="form-control"
                    accept="images *"
                    required
                    />
                    <br/>
                    
                    <button type="submit" className="btn btn-primary">Add Product</button>


                </form>
            </div>
        </div>
    );
};

export default Addproduct;