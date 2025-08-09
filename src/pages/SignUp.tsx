import { useRef } from "react";
import { Button } from "../components/Button";
import { InputBox } from "../components/Input";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router";


export function SignUp(){
    const navigate = useNavigate();
    const userNameRef = useRef<HTMLInputElement>()
    const passwordRef = useRef<HTMLInputElement>()
    async function SignUp(){
        const userName = userNameRef?.current?.value;
        const password = passwordRef?.current?.value;
       await axios.post(BACKEND_URL+"/api/v1/signUp",{userName,password},{withCredentials:true});
       alert('You sucessfully signed Up !!')
       navigate('/signIn');
    }
    return (
        <div className="h-screen w-screen bg-gray-200 flex justify-center items-center">
            <div className="bg-white rounded-xl border min-w-48 p-8">
               <InputBox ref={userNameRef} placeholder="UserName" ></InputBox>
               <InputBox ref={passwordRef} placeholder="password" ></InputBox>
               <div className="flex justify-center p-4">   <Button onClick={SignUp} variants="primary" loading={false} text="SignUp" fullWidth={true}></Button></div>
             
            </div>

        </div>
    )
}