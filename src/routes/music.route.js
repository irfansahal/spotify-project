const express = require('express');
const musicRoute = require('../controllers/music.controller');
const multer = require('multer');
const authMiddleWere = require('../middleWere/auth.Middlewere');


const router = express.Router();
const upload = multer({ storage : multer.memoryStorage() })


router.post("/create", authMiddleWere.authArtist, upload.single('music'), musicRoute.createMusic);

router.post("/album", authMiddleWere.authArtist, musicRoute.createAlbum);

router.get("/", authMiddleWere.authUser, musicRoute.getMusic);

router.get("/get-album", authMiddleWere.authUser, musicRoute.getAllAlbum);

router.get("/get-album/:albumId", authMiddleWere.authUser, musicRoute.getAlbumId);
module.exports = router