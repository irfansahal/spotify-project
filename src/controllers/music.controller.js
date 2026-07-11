const musicModule = require('../models/music.model');
const jwt = require('jsonwebtoken');
const imageKit = require('imagekit');
const { uploadImageKit } = require('../services/imageKit')
const albumModel = require('../models/album.mode')


const createMusic =  async ( req, res ) => {
    

    const { title } = req.body
    //const fileUri = req.file


        const result = await uploadImageKit(req.file.buffer);

        const newMusic = await musicModule.create({
           uri : result.url,
           title,
           artist : req.user.id
        })
        
       res.status(201).json({
            message : "Music creatd successfully",
            music : {
               id : newMusic._id,
               title : newMusic.title,
               uri : newMusic.uri,
               artist : newMusic.artist
            }
        });
     
}

const createAlbum = async ( req , res ) => {


     const { title, musics } = req.body;

     const album = await albumModel.create({
          title,
          musics: musics,
          artist : req.user.id 
     })
     
     res.status(201).json({
        message : "Album created successfully",
        album :{
            title : album.title,
            musics: album.musics,
            artist : album.artist,
        }
     })
}

const getMusic = async ( req, res ) => {
     
    const musics = await musicModule
    .find()
    .skip(1)
    .limit(2)
    .populate("artist","userName email")
     
    res.status(200).json({
        message: "Getting msuique successfully",
        musics : musics
    })
    
}

const getAllAlbum = async ( req, res ) => {
    
    const Album = await albumModel
    .find()
    .select("title artist ")
    .populate("artist", "userName email")
    
    res.status(401).json({
        message : "Getting Albums Completed succesfully",
        Album
    })
}

const getAlbumId = async ( req, res ) => {
    const albumId = req.params.albumId

    const albums = await albumModel.find({
        _id : albumId
    });

    res.status(200).json({
        message : "Users fetched successfully",
        albums
    });
}

module.exports = { createMusic, createAlbum, getMusic, getAllAlbum, getAlbumId }