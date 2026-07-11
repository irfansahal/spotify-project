const { ImageKit } =  require('@imagekit/nodejs');


const imageKitInstance = new ImageKit({
     privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

const uploadImageKit = async (buffer) => {
    
    const response = await imageKitInstance.files.upload({
        file : buffer.toString("base64"),
        fileName : "music" + Date.now(),
        folder : "yt-complete-backend/music"
    })    
   
    return response;
}

module.exports = { uploadImageKit };