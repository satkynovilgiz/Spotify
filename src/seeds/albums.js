import mongoose from "mongoose";
import { Song } from "../models/song.model.js";
import { Album } from "../models/album.model.js";
import { config } from "dotenv";

config();

// Demo-only content: Lorem Picsum for cover art and the freely-reusable
// SoundHelix sample tracks for audio, so the app has something to show and
// play without needing real Cloudinary-hosted uploads.
const soundHelixUrl = (track) =>
	`https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${track}.mp3`;
const coverUrl = (seed) => `https://picsum.photos/seed/${seed}/400/400`;

const seedDatabase = async () => {
	try {
		await mongoose.connect(process.env.MONGODB_URI);

		// Clear existing data
		await Album.deleteMany({});
		await Song.deleteMany({});

		// First, create all songs
		const createdSongs = await Song.insertMany([
			{ title: "City Rain", artist: "Urban Echo", track: 7, seed: "alb-song-7", duration: 209 },
			{ title: "Neon Lights", artist: "Night Runners", track: 5, seed: "alb-song-5", duration: 231 },
			{ title: "Urban Jungle", artist: "City Lights", track: 15, seed: "alb-song-15", duration: 229 },
			{ title: "Neon Dreams", artist: "Cyber Pulse", track: 13, seed: "alb-song-13", duration: 204 },
			{ title: "Summer Daze", artist: "Coastal Kids", track: 4, seed: "alb-song-4", duration: 224 },
			{ title: "Ocean Waves", artist: "Coastal Drift", track: 9, seed: "alb-song-9", duration: 227 },
			{ title: "Crystal Rain", artist: "Echo Valley", track: 16, seed: "alb-song-16", duration: 211 },
			{ title: "Starlight", artist: "Luna Bay", track: 10, seed: "alb-song-10", duration: 213 },
			{ title: "Stay With Me", artist: "Sarah Mitchell", track: 1, seed: "alb-song-1", duration: 206 },
			{ title: "Midnight Drive", artist: "The Wanderers", track: 2, seed: "alb-song-2", duration: 215 },
			{ title: "Moonlight Dance", artist: "Silver Shadows", track: 14, seed: "alb-song-14", duration: 217 },
			{ title: "Lost in Tokyo", artist: "Electric Dreams", track: 3, seed: "alb-song-3", duration: 198 },
			{ title: "Neon Tokyo", artist: "Future Pulse", track: 1, seed: "alb-song-17", duration: 233 },
			{ title: "Purple Sunset", artist: "Dream Valley", track: 12, seed: "alb-song-12", duration: 236 },
		].map((song) => ({
			title: song.title,
			artist: song.artist,
			imageUrl: coverUrl(song.seed),
			audioUrl: soundHelixUrl(song.track),
			duration: song.duration,
		})));

		// Create albums with references to song IDs
		const albums = [
			{
				title: "Urban Nights",
				artist: "Various Artists",
				imageUrl: coverUrl("album-urban-nights"),
				releaseYear: 2024,
				songs: createdSongs.slice(0, 4).map((song) => song._id),
			},
			{
				title: "Coastal Dreaming",
				artist: "Various Artists",
				imageUrl: coverUrl("album-coastal-dreaming"),
				releaseYear: 2024,
				songs: createdSongs.slice(4, 8).map((song) => song._id),
			},
			{
				title: "Midnight Sessions",
				artist: "Various Artists",
				imageUrl: coverUrl("album-midnight-sessions"),
				releaseYear: 2024,
				songs: createdSongs.slice(8, 11).map((song) => song._id),
			},
			{
				title: "Eastern Dreams",
				artist: "Various Artists",
				imageUrl: coverUrl("album-eastern-dreams"),
				releaseYear: 2024,
				songs: createdSongs.slice(11, 14).map((song) => song._id),
			},
		];

		// Insert all albums
		const createdAlbums = await Album.insertMany(albums);

		// Update songs with their album references
		for (let i = 0; i < createdAlbums.length; i++) {
			const album = createdAlbums[i];
			const albumSongs = albums[i].songs;

			await Song.updateMany({ _id: { $in: albumSongs } }, { albumId: album._id });
		}

		console.log("Database seeded successfully!");
	} catch (error) {
		console.error("Error seeding database:", error);
	} finally {
		mongoose.connection.close();
	}
};

seedDatabase();
