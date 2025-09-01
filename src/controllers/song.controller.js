// src/controllers/song.controller.js
import { Song } from "../models/song.model.js";

/**
 * Получить все песни, сортированные от новых к старым
 */
export const getAllSongs = async (req, res, next) => {
	try {
		const songs = await Song.find().sort({ createdAt: -1 });
		res.json(songs);
	} catch (error) {
		console.error("Error in getAllSongs:", error);
		res.status(500).json({ message: "Failed to fetch all songs", error: error.message });
	}
};

/**
 * Получить случайные 6 "Featured" песен
 */
export const getFeaturedSongs = async (req, res, next) => {
	try {
		const songs = await Song.aggregate([
			{ $sample: { size: 6 } },
			{ $project: { _id: 1, title: 1, artist: 1, imageUrl: 1, audioUrl: 1 } },
		]);
		res.json(songs);
	} catch (error) {
		console.error("Error in getFeaturedSongs:", error);
		res.status(500).json({ message: "Failed to fetch featured songs", error: error.message });
	}
};

/**
 * Получить 4 случайные песни "Made For You"
 */
export const getMadeForYouSongs = async (req, res, next) => {
	try {
		const songs = await Song.aggregate([
			{ $sample: { size: 4 } },
			{ $project: { _id: 1, title: 1, artist: 1, imageUrl: 1, audioUrl: 1 } },
		]);
		res.json(songs);
	} catch (error) {
		console.error("Error in getMadeForYouSongs:", error);
		res.status(500).json({ message: "Failed to fetch 'Made For You' songs", error: error.message });
	}
};

/**
 * Получить 4 случайные "Trending" песни
 */
export const getTrendingSongs = async (req, res, next) => {
	try {
		const songs = await Song.aggregate([
			{ $sample: { size: 4 } },
			{ $project: { _id: 1, title: 1, artist: 1, imageUrl: 1, audioUrl: 1 } },
		]);
		res.json(songs);
	} catch (error) {
		console.error("Error in getTrendingSongs:", error);
		res.status(500).json({ message: "Failed to fetch trending songs", error: error.message });
	}
};
