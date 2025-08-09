import { useRef, useState } from "react";
import { CrossIcon } from "../icons/CrossIcon";
import { Button } from "./Button";
import { InputBox } from "./Input";
import axios from "axios";
import { BACKEND_URL } from "../config";

enum contentType {
  Youtube = "Youtube",
  Twitter = "twitter",
}
export function CreateContent({ open, onclose }) {
  const titleRef = useRef<HTMLInputElement>();
  const linkRef = useRef<HTMLInputElement>();
  const [type, setType] = useState(contentType.Youtube);
  async function addContent() {
    const title = titleRef.current?.value;
    const link = linkRef.current?.value;
    await axios.post(BACKEND_URL+"/api/v1/content",{link,type,title},{headers:{
      "Authorization" : localStorage.getItem("token")
    }})
    onclose()
  }
  return (
    <div>
      {open && (
        <div className="w-screen h-screen fixed top-0 left-0 bg-opacity-70 bg-black flex justify-center">
          <div className="bg-white w-1/5 rounded-lg p-4 h-[50%] my-auto ">
            <div className="flex justify-end cursor-pointer" onClick={onclose}>
              {" "}
              <CrossIcon />
            </div>

            <div>
              <InputBox ref={titleRef} placeholder="Type"></InputBox>
              <InputBox ref={linkRef} placeholder="Link"></InputBox>
            </div>
            <h1 className="flex justify-center text-lg font-semibold text-gray-700">Type</h1>
            <div className="flex gap-2 my-4">
              <Button
                text="Youtube"
                variants={
                  type === contentType.Youtube ? "primary" : "secondary"
                }
                onClick={() => {
                  setType(contentType.Youtube);
                }}
              ></Button>
              <Button
                text="Twitter"
                variants={
                  type === contentType.Twitter ? "primary" : "secondary"
                }
                onClick={() => {
                  setType(contentType.Twitter);
                }}
              ></Button>
            </div>

            <div className="flex justify-center">
              {" "}
              <Button
                onClick={addContent}
                variants="primary"
                text="Submit"
              ></Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
