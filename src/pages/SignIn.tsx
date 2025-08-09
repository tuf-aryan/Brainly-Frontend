import axios from "axios";
import { Button } from "../components/Button";
import { InputBox } from "../components/Input";
import { BACKEND_URL } from "../config";
import { useRef } from "react";
import { useNavigate } from "react-router";

export function SignIn() {
    const navigate = useNavigate();
  const userNameRef = useRef<HTMLInputElement>();
  const passwordRef = useRef<HTMLInputElement>();
  async function SignIn() {
    const userName = userNameRef?.current?.value;
    const password = passwordRef?.current?.value;
    const response = await axios.post(
      BACKEND_URL + "/api/v1/signIn",
      { userName, password },
      { withCredentials: true }
    );
    const jwt = response.data.token;
    localStorage.setItem("token",jwt);
    navigate('/dashboard')
  }
  return (
    <div className="h-screen w-screen bg-gray-200 flex justify-center items-center">
      <div className="bg-white rounded-xl border min-w-48 p-8">
        <InputBox ref={userNameRef} placeholder="UserName"></InputBox>
        <InputBox ref={passwordRef} placeholder="password"></InputBox>
        <div className="flex justify-center p-4">
          {" "}
          <Button
            onClick={SignIn}
            variants="primary"
            loading={false}
            text="SignIn"
            fullWidth={true}
          ></Button>
        </div>
      </div>
    </div>
  );
}
