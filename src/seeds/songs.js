import mongoose from "mongoose";
import { Song } from "../models/song.model.js";
import { config } from "dotenv";

config();

// Demo-only content: Lorem Picsum for cover art and the freely-reusable
// SoundHelix sample tracks for audio, so the app has something to show and
// play without needing real Cloudinary-hosted uploads.
const soundHelixUrl = (track) =>
	`https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${track}.mp3`;
const coverUrl = (seed) => `https://picsum.photos/seed/${seed}/400/400`;

const songs = [
	{ title: "Stay With Me", artist: "Sarah Mitchell", track: 1, seed: "song-1", duration: 206 },
	{ title: "Midnight Drive", artist: "The Wanderers", track: 2, seed: "song-2", duration: 215 },
	{ title: "Lost in Tokyo", artist: "Electric Dreams", track: 3, seed: "song-3", duration: 198 },
	{ title: "Summer Daze", artist: "Coastal Kids", track: 4, seed: "song-4", duration: 224 },
	{ title: "Neon Lights", artist: "Night Runners", track: 5, seed: "song-5", duration: 231 },
	{ title: "Mountain High", artist: "The Wild Ones", track: 6, seed: "song-6", duration: 243 },
	{ title: "City Rain", artist: "Urban Echo", track: 7, seed: "song-7", duration: 209 },
	{ title: "Desert Wind", artist: "Sahara Sons", track: 8, seed: "song-8", duration: 219 },
	{ title: "Ocean Waves", artist: "Coastal Drift", track: 9, seed: "song-9", duration: 227 },
	{ title: "Starlight", artist: "Luna Bay", track: 10, seed: "song-10", duration: 213 },
	{ title: "Winter Dreams", artist: "Arctic Pulse", track: 11, seed: "song-11", duration: 221 },
	{ title: "Purple Sunset", artist: "Dream Valley", track: 12, seed: "song-12", duration: 236 },
	{ title: "Neon Dreams", artist: "Cyber Pulse", track: 13, seed: "song-13", duration: 204 },
	{ title: "Moonlight Dance", artist: "Silver Shadows", track: 14, seed: "song-14", duration: 217 },
	{ title: "Urban Jungle", artist: "City Lights", track: 15, seed: "song-15", duration: 229 },
	{ title: "Crystal Rain", artist: "Echo Valley", track: 16, seed: "song-16", duration: 211 },
	{ title: "Neon Tokyo", artist: "Future Pulse", track: 1, seed: "song-17", duration: 233 },
	{ title: "Midnight Blues", artist: "Jazz Cats", track: 2, seed: "song-18", duration: 203 },
].map((song) => ({
	title: song.title,
	artist: song.artist,
	imageUrl: coverUrl(song.seed),
	audioUrl: soundHelixUrl(song.track),
	duration: song.duration,
}));

const seedSongs = async () => {
	try {
		await mongoose.connect(process.env.MONGODB_URI);

		// Only clear standalone songs (no albumId) - leave songs that belong
		// to an album alone so running this after seed:albums doesn't orphan
		// those albums' song references.
		await Song.deleteMany({ albumId: null });

		// Insert new songs
		await Song.insertMany(songs);

		console.log("Songs seeded successfully!");
	} catch (error) {
		console.error("Error seeding songs:", error);
	} finally {
		mongoose.connection.close();
	}
};

seedSongs();
