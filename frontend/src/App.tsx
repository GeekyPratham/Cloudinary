// import {  useState } from 'react'
// import axios from 'axios';
// function App() {
//   const [file,setFile] = useState<File | null>(null);
//   const [url,setUrl] = useState<string>("");
//   // const currentFile = useRef<File | null>(null);
//   const handleFileUpload = async()=>{
//     if(!file) return;
//     try{
//       console.log("hello")

//       // request signature from backend for uploading the file to cloudinary
//       const signRes = await axios.post("http://localhost:5000/signature",
//         {
//         folder :"sign/test2/fold3", // <-- yaha folder set kiya

//         public_id: "test1img1" // <-- yaha public_id set kiya
     
//       }
//     )

//       const {signature,timestamp,api_key,cloud_name} = signRes.data;

//       console.log(signature,timestamp,api_key,cloud_name);

//       // now upload the file to cloudinary

//       const formData = new FormData();
//       formData.append("file",file);
//       formData.append("api_key",api_key);
//       formData.append("timestamp",timestamp.toString());
//       formData.append("signature",signature);
//       formData.append("folder","sign/test2/fold3");
//       formData.append("public_id","test1img1");

//       const cloudRes = await fetch(`https://api.cloudinary.com/v1_1/${cloud_name}/image/upload`,{
//         method:"POST",

//         body:formData
//       });
//       const cloudData = await cloudRes.json();

//       // we can use axios also to upload file to cloudinary
//       // const cloudRes2 = await axios.post(`https://api.cloudinary.com/v1_1/${cloud_name}/auto/upload`,formData})
//       // const cloudData2 = await cloudRes2.data;
      
//       console.log(cloudData);
//       console.log(cloudData.secure_url);
//       setUrl(cloudData.secure_url);
     
//     }
//     catch(err){
//       console.log(err);
//     }

//   }
//   return(
//     <div className="App">
//       <h1 className="text-3xl font-bold underline">
//         Hello world
//       </h1>

//       <input type="file"  onChange={(e)=>{
//         setFile(e.target.files ? e.target.files[0] : null);
//       }}/>
//       <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={handleFileUpload}>upload</button>
//       <br></br>
//       {
//         url?<div>{url}</div>:"no url"
//       }
//     </div>
//   )
// }
// export default App



// import React, { useState } from "react";
// import axios from "axios";

// export default function BackendUpload() {
//   const [file, setFile] = useState<File | null>(null);
//   const [uploading, setUploading] = useState(false);

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => setFile(e.target.files?.[0] ?? null);

//   const handleUpload = async () => {
//     if (!file) return alert("Select file first");
//     setUploading(true);

//     try {
//       const formData = new FormData();
//       formData.append("file", file);

//       // Send file to backend
//       const res = await axios.post("http://localhost:5000/api/upload", formData);

//       console.log("Uploaded URL:", res.data.url);
//       alert("Uploaded: " + res.data.url);
//     } catch (err) {
//       console.error(err);
//       alert("Upload failed");
//     } finally {
//       setUploading(false);
//     }
//   };

//   return (
//     <div>
//       <input type="file" onChange={handleFileChange} />
//       <button onClick={handleUpload} disabled={uploading}>
//         {uploading ? "Uploading..." : "Upload"}
//       </button>
//     </div>
//   );
// }



// with delete url


import React, { useState } from "react";
import axios from "axios";

type UploadedFile = {
  url: string;
  public_id: string;
};

export default function BackendUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState<UploadedFile | null>(null);
  const [deleting, setDeleting] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setFile(e.target.files?.[0] ?? null);

  const handleUpload = async () => {
    if (!file) return alert("Select file first");
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      // Send file to backend
      const res = await axios.post("http://localhost:5000/api/upload", formData);

      console.log("Uploaded:", res.data);
      setUploaded(res.data); // { url, public_id }
      alert("Uploaded successfully!");
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async () => {
    if (!uploaded) return;
    setDeleting(true);

    try {
      await axios.delete("http://localhost:5000/api/delete", {
        data: { public_id: uploaded.public_id },
      });

      alert("Image deleted successfully");
      setUploaded(null); // remove from UI
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload} disabled={uploading || !file}>
        {uploading ? "Uploading..." : "Upload"}
      </button>

      {uploaded && (
        <div style={{ marginTop: "20px" }}>
          <p>
            <strong>Uploaded URL:</strong>{" "}
            <a href={uploaded.url} target="_blank" rel="noopener noreferrer">
              {uploaded.url}
            </a>
          </p>
          <img
            src={uploaded.url}
            alt="uploaded preview"
            style={{ width: "200px", display: "block", margin: "10px 0" }}
          />
          <button onClick={handleDelete} disabled={deleting}>
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      )}
    </div>
  );
}
