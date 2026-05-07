import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";//navigation
import axios from "axios"; //library that allows access to Api 
import { useState } from "react"; //its used for state management


const Signup = () => {
    // create the hooks 
    const [username, setUsername] = useState ("");
    const [email, setEmail] = useState ("");
    const [password, setPassword] = useState ("");
    const[phone, setPhone] = useState ("");


    // set of hooks to assit in monitoring signup process 
    const [success, setSuccess] = useState("");
    const [error,setError] = useState ("");
    const [loading, setLoading]= useState("");

    // function to assit in form submission 
    const submit = async (e) =>{
        // prevent empty or default form submission 
        e.preventDefault();

        //update the state to be loading
        setLoading("please wait as we upload your  date..");

        // try and catch exception 
        try {
            //put the data hooks in a variable called  data
            const data = new FormData();
            data.append("username",username);
            data.append("email", email);
            data.append("password",password);
            data.append("phone", phone);

            //the backend api is contacted to initiate connection and allow data upload to the database.backend api gives a response 
            //Axios is a module that assits in all this process


            const response = await axios.post("https://liliana.alwaysdata.net/api/signup",data);

            //after the data has been posted setsuccess messsage and setloading to empty string
            setLoading("");
            
            setSuccess(response.data.message);
            // set the input fields to be empty 
            setUsername ("");
            setEmail ("");
            setPassword ("");
            setPhone("");




        } catch (error){
            setLoading ("");
            setError(error.message);

        };

    };


    return(
        <div className="row justify-content-center mt-4 ">
            <div className="col-md-6 shadow card p-4">

                {/* the title of the form  */}
                <h3 className="text-primary ">Sign Up</h3>
                {/* Form  */}
                <form onSubmit={submit}>
                    {/* binding the various status message */}
                    <h5 className="text-primary">{loading}</h5>
                    <h5 className="text-success">{success}</h5>
                    <h5 className="text-danger">{error}</h5>
                    <input
                        type="text"
                        placeholder="Enter username"
                        className="form-control"
                        value={username} //variable
                        onChange={(e)  => setUsername(e.target.value)}
                        required
                    />
                    <br/>
                    <input
                        type="Email"
                        placeholder="Enter your email"
                        className="form-control"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <br/>
                    <input
                        type="password"
                        placeholder="Enter password"
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <br/>
                    <input
                        type="number"
                        placeholder="enter phone number"
                        className="form-control"
                        value={phone}

                        onChange={(e) => setPhone(e.target.value)}
                        required
                    />
                    <br/>
                    <button type="submit" className="btn btn-primary ">Sign Up

                    </button>
                </form>
                Already have an account ? <Link to ="/Signin" >Sign In</Link>

            </div>
            
        </div>
    );
};

export default Signup;
