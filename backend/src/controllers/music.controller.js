const musicModel = require("../models/music.model");
const albumModel = require("../models/album.model");
const { uploadFile } = require("../services/storage.service");
const jwt = require("jsonwebtoken");

async function createMusic(req, res) {
    const { title } = req.body;
    const file = req.file;

    const result = await uploadFile(file.buffer.toString("base64"));
    console.log(result);

    const music = await musicModel.create({
      url: result.url,
      title,
      artist: req.user.id,
    });

    res.status(201).json({
      message: "Music created successfully",
      music: {
        id: music.id,
        title: music.title,
        url: music.url,
        artist: music.artist,
      },
    });
  
}

async function createAlbum(req, res) {
    const { title, musics } = req.body;
    const album = await albumModel.create({
      title,
      musics: musics,
      artist: req.user.id,
    });

    res.status(201).json({
      message: "Album created successfully",
      album: {
        id: album.id,
        title: album.title,
        musics: album.musics,
        artist: album.artist,
      },
    });
 
}

async function getAllMusics(req, res) {
  const musics = await musicModel
  .find()
  .limit(20) //2 music hi aayegay sare ayegay toh Ram bhar jayegi
  .populate("artist", "username email");

  res.status(200).json({
    message: "Musics fetched successfully",
    musics: musics,
  });
}

async function getAllAlbums(req, res) {
  const albums = await albumModel.find().select("-musics").populate("artist", "username email");

  res.status(200).json({
    message: "Albums fetched successfully",
    albums: albums,
  });
}

async function getAlbumById(req, res) {
  const { albumId } = req.params;
  const album = await albumModel.findById(albumId).populate("musics","title url").populate("artist", "username email");
  res.status(200).json({
    message: "Album fetched successfully",
    album: album,
  });
}

module.exports = { createMusic, createAlbum, getAllMusics, getAllAlbums, getAlbumById };