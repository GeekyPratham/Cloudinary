// const express = require('express'); // commonjs import  
// const cors = require('cors');
// const cloudinary = require('cloudinary');

// const app = express(); // ye express ka instance hai
// const PORT = 5000 ;
// app.use(express.json());// ye middleware hai body ko json me convert karega
// app.use(cors());// ye middleware hai jo cross origin request ko allow karega


// const api_secret = '';
// const api_key = '';
// const cloud_name = '';

// // configure cloudinary
// // v2 is used for newer version


// cloudinary.v2.config({ 
//     cloud_name: '',
//     api_key: '',
//     api_secret: ''
// })

// // signature endpoint

// // client call this before uploading the file to cloudinary directly from client side to get the signature
// // imp : protect this endpoint using authentication like jwt or session

// app.post("/signature",(req,res)=>{
//     // accept optional params from client
//     const {folder,public_id} = req.body;
//     console.log(folder,public_id);

//     const timestamp = Math.round((new Date()).getTime()/1000);
//     console.log(timestamp);
//     // timestamp is in seconds 

//     // build params to sign. Only add those which are sent by client
//     // if we include 'floder' in signature and client does not send it , then signature will be invalid

//     let params_to_sign = {timestamp};

//     console.log(params_to_sign);
//     if(folder)params_to_sign.folder = folder;
//     if(public_id)params_to_sign.public_id = public_id;

//     console.log(params_to_sign);

//     // generate signature using sdk util
//     const signature = cloudinary.v2.utils.api_sign_request(params_to_sign,api_secret);

//     console.log(signature);
//     // Return signature + timestamp + public API info (api_key & cloud_name)

//     return res.json({
//         signature,
//         timestamp,
//         api_key,
//         cloud_name
//     })
// })


// app.listen(PORT);// ye server ko start karega


// const express = require('express'); // commonjs import  
// const cors = require('cors');
// const cloudinary = require('cloudinary');

// const multer = require("multer");
// const fs = require('fs');

// const app = express();
// app.use(express.json());// ye middleware hai body ko json me convert karega
// app.use(cors());// ye middleware hai jo cross origin request ko allow karega
// const upload = multer({ dest: "temp/" }); // temporary storage for uploaded file

// cloudinary.v2.config({ 
//     cloud_name: '',
//     api_key: '',
//     api_secret: ''
// })

// // Endpoint for frontend to send file
// app.post("/api/upload", upload.single("file"), async (req, res) => {
//     console.log("hello from backend");
//   try {
//     const filePath = req.file.path;

//     // Upload to Cloudinary
//     const result = await cloudinary.v2.uploader.upload(filePath, {
//       folder: "users/Gallery",      // your folder
//       public_id: `image_${Date.now()}` // optional unique name
//     });
//     console.log(result);
    

//     // Send secure URL back to frontend
//     res.json({ url: result.secure_url });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Upload failed" });
//   } finally {
//     // Always try to delete temp file
//     try { 
//         console.log("Deleting temp file");
//          fs.unlinkSync( req.file.path); 
//         console.log("after deleting temp file");
//     } catch (e) { 
//         console.error("Temp file deletion failed", e); 
//     }
//   }
// });

// const PORT = 5000;
// app.listen(PORT, () => console.log(`Server running on ${PORT}`));


// with delete api

const express = require('express'); // commonjs import  
const cors = require('cors');
const cloudinary = require('cloudinary');
const multer = require("multer");
const fs = require('fs');

const app = express();
app.use(express.json()); // Middleware: parse JSON body
app.use(cors()); // Middleware: allow cross-origin requests
const upload = multer({ dest: "temp/" }); // temporary storage for uploaded file

// Cloudinary config
cloudinary.v2.config({ 
    cloud_name: '',
    api_key: '',
    api_secret: ''
});

// ===== Upload API =====
app.post("/api/upload", upload.single("file"), async (req, res) => {
    console.log("hello from backend");
    try {
        const filePath = req.file.path;

        // Upload to Cloudinary
        const result = await cloudinary.v2.uploader.upload(filePath, {
            folder: "users/Gallery",      // Cloudinary folder
            public_id: `image_${Date.now()}` // unique name
        });
        console.log(result);

        // Send secure URL & public_id back to frontend
        res.json({ 
            url: result.secure_url,
            public_id: result.public_id 
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Upload failed" });
    } finally {
        // Always try to delete temp file
        try { 
            console.log("Deleting temp file");
            fs.unlinkSync(req.file.path); 
            console.log("after deleting temp file");
        } catch (e) { 
            console.error("Temp file deletion failed", e); 
        }
    }
});

// ===== Delete API =====
// Frontend will send { public_id: "users/Gallery/image_123456789" }
app.delete("/api/delete", async (req, res) => {
    try {
        const { public_id } = req.body;
        if (!public_id) return res.status(400).json({ error: "public_id required" });

        const result = await cloudinary.v2.uploader.destroy(public_id,{invalidate: true});
        // invalidate:true ensures cached images/CDN are also removed so that deleted image url can not shows image anymore
        console.log(result);

        if (result.result === "ok") {
            res.json({ message: "Image deleted successfully" });
        } else {
            res.status(400).json({ error: "Delete failed", details: result });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error while deleting" });
    }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
