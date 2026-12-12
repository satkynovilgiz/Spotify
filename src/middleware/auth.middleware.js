import { clerkClient } from "@clerk/express";

const isClerkConfigured = Boolean(
	process.env.CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY
);

export const protectRoute = async (req, res, next) => {
	if (!req.auth.userId) {
		return res.status(401).json({ message: "Unauthorized - you must be logged in" });
	}
	next();
};

export const requireAdmin = async (req, res, next) => {
	// Demo mode (no Clerk keys configured): there's no real Clerk account to
	// look up, so just allow access - see src/index.js for the matching
	// fake req.auth.
	if (!isClerkConfigured) {
		return next();
	}

	try {
		const currentUser = await clerkClient.users.getUser(req.auth.userId);
		const isAdmin = process.env.ADMIN_EMAIL === currentUser.primaryEmailAddress?.emailAddress;

		if (!isAdmin) {
			return res.status(403).json({ message: "Unauthorized - you must be an admin" });
		}

		next();
	} catch (error) {
		next(error);
	}
};
