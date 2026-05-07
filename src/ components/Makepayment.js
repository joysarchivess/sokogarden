import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react"; //used for state management
import axios from "axios"; //access to communication to api
import { useLocation } from "react-router-dom"; //USED TO EXTRACT A GIVEN PRODUCT DETAILS IE THE PRODUCT TO BE PURCHASED


const Makepayment = () => {


    //EXTRACT THE PRODUCT DETAILS (products to be purchased)
    const {product} = useLocation().state || {};


    // hook to hold the phone number 
    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState ("");
     


    const submit = async (e) => {
        //prevent the default js function
        e.preventDefault()


        //upload the status of the message
        setMessage("Please wait as we process!")
        //extract the phone number from the form
        const data =  new FormData();
        data.append("phone", phone);
        data.append("amount", product.product_cost)
        //post data to the api
        const response = await axios.post("https://liliana.alwaysdata.net/api/mpesa_payment",data);

        setMessage("Please complete the paymenton your phone")
    }


    return(
        <div >
            <h1 className = "p-2 text-center text-primary">LIPA NA MPESA</h1>
            <p>Product Name: {product. product_name}</p>
            <p>Product cost : {product.product_cost}</p>
             {/* form where user imputs their phone number  */}
             <form onSubmit={submit}>
                <input
                    type="text"
                    placeholder="Enter your phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />
                <br/>
                <br/>
                <button className="btn btn-dark">Make payment</button>

             </form>
        </div>
    );
};

export default Makepayment;
