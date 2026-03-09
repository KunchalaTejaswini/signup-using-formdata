import React from 'react'
import { useRef } from 'react';
import { useState } from 'react';

function Signup() {
    let [profilePic,setProfilePic] = useState("");
    let firstNameInputRef = useRef();
    let lastNameInputRef = useRef();
    let emailInputRef = useRef();
    let passwordInputRef = useRef();
    let mobileNumberInputRef = useRef();
    let ageInputRef = useRef();
    let profilePicInputRef = useRef();


    // -------- Signup using JSON --------
    let signupUsingJSON = async () => {

        let dataToSendJSO = {
            firstName: firstNameInputRef.current.value,
            lastName: lastNameInputRef.current.value,
            email: emailInputRef.current.value,
            password: passwordInputRef.current.value,
            mobileNumber: mobileNumberInputRef.current.value,
            age: Number(ageInputRef.current.value),
            profilePic: profilePicInputRef.current.value
        }

        let dataToSendJSON = JSON.stringify(dataToSendJSO);

        let myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        let reqOptions = {
            method: "POST",
            body: dataToSendJSON,
            headers: myHeaders
        }

        let JSONData = await fetch('http://localhost:8000/signup', reqOptions);
        let JSOData = await JSONData.json();

        console.log(JSOData);
        alert("Signup Successful (JSON)");
    }


    // -------- Signup using FormData (File Upload) --------
    let signupUsingURLEncoded = async () => {

        let dataToSend = new FormData();

        dataToSend.append("firstName", firstNameInputRef.current.value);
        dataToSend.append("lastName", lastNameInputRef.current.value);
        dataToSend.append("email", emailInputRef.current.value);
        dataToSend.append("password", passwordInputRef.current.value);
        dataToSend.append("mobileNumber", mobileNumberInputRef.current.value);
        dataToSend.append("age", ageInputRef.current.value);

        dataToSend.append(
            "profilePic",
            profilePicInputRef.current.files[0]
        );

        let reqOptions = {
            method: "POST",
            body: dataToSend
        }

        let JSONData = await fetch('http://localhost:8000/signupURL', reqOptions);
        let JSOData = await JSONData.json();

        console.log(JSOData);
        alert("Signup Successful (FormData)");
    }

        // -------- Signup using FormData (File Upload) --------
        let signupUsingFormData = async () => {
            let dataToSend = new FormData();
            dataToSend.append("firstName", firstNameInputRef.current.value);
            dataToSend.append("lastName", lastNameInputRef.current.value);
            dataToSend.append("email", emailInputRef.current.value);
            dataToSend.append("password", passwordInputRef.current.value);
            dataToSend.append("mobileNumber", mobileNumberInputRef.current.value);
            dataToSend.append("age", ageInputRef.current.value);
            for (let i=0; i<profilePicInputRef.current.files.length; i++){
                dataToSend.append(
                    "profilePic",
                    profilePicInputRef.current.files[i]
                );
            }
           
            let reqOptions = {
                method: "POST",
                body: dataToSend,
            }

            let JSONData = await fetch('http://localhost:8000/signupFormData', reqOptions);
            let JSOData = await JSONData.json();
                
};
     

    return (
        <div>
            <form>
                <h1>Signup</h1>

                <div>
                    <label>First Name</label>
                    <input type="text" ref={firstNameInputRef} />
                </div>

                <div>
                    <label>Last Name</label>
                    <input type="text" ref={lastNameInputRef} />
                </div>

                <div>
                    <label>Email</label>
                    <input type="email" ref={emailInputRef} />
                </div>

                <div>
                    <label>Password</label>
                    <input type="password" ref={passwordInputRef} />
                </div>

                <div>
                    <label>Mobile Number</label>
                    <input type="number" ref={mobileNumberInputRef} />
                </div>

                <div>
                    <label>Age</label>
                    <input type="number" ref={ageInputRef}/>
                </div>
                <div>
                    <img src={profilePic} alt="Profile Pic" />
                </div>

                <div>
                    <label>Profile Pic</label>
                    <input  ref={profilePicInputRef} 
                    type ='file' onChange={(e)=>{
                    let selectedPath = URL.createObjectURL(e.target.files[0]);
                    setProfilePic(selectedPath);

                    }}/>
                </div>

                <div>
                    <button type="button" onClick={signupUsingJSON}>
                        Signup (JSON)
                    </button>

                    <button type="button" onClick={signupUsingURLEncoded}>
                        Signup (URL Encoded)
                    </button>

                    <button type="button" onClick={signupUsingFormData}>
                        Signup (FormData)
                    </button>

                </div>

            </form>
        </div>
    )
}

export default Signup;