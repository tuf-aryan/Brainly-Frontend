import { useEffect, useState } from "react";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { CreateContent } from "../components/CreateContent";
import { PlusIcon } from "../icons/PlusIcon";
import { ShareIcon } from "../icons/shareIcon";
import { SideBar } from "../components/SideBar";
import { useContent } from "../hooks/useContent";
import { BACKEND_URL } from "../config";
import axios from "axios";

function Dashboard() {
  const [modelOpen, setModelOpen] = useState(false);
  const {contents,refresh} = useContent()
  useEffect(()=>{
 refresh()
  },[modelOpen])
  return (
    <>
      <div>
        <div>
          {" "}
          <SideBar />
        </div>
        <div className="ml-72 bg-gray-200 min-h-screen p-4">
          {" "}
          <CreateContent
            open={modelOpen}
            onclose={() => {
              setModelOpen(false);
            }}
          />
          <div className="flex gap-4 justify-end ">
            {" "}
            <Button
              variants="primary"
              text="Add Content"
              startIcon={<PlusIcon />}
              onClick={() => setModelOpen(true)}
            ></Button>
            <Button
              variants="secondary"
              text="Share Brain"
              onClick={async ()=> {const res = await axios.post(BACKEND_URL+'/api/v1/brain/share',{share:'true'},{headers:{"Authorization":localStorage.getItem('token')}});
               const shareUrl = "http://localhost:5173/share/"+res.data.hash;
              alert(shareUrl)}}
              startIcon={<ShareIcon />}
            ></Button>
          </div>
          <div className="flex gap-4 flex-wrap">
            {contents.map(({type,link,title})=><Card
              type={type}
              link={link}
              title={title}
            />)}
          
           
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
