import { DateTime, Str } from "chanfana";
import type { Context } from "hono";
import { z } from "zod";

export type AppContext = Context<{ Bindings: Env }>;

export const SCORE = z.object({
	username: Str({ description: "The player's username" }).min(1).max(30),
	highscore: z.number({ description: "The player's highest score" }).min(0),
	highlevel: z.number({ description: "The player's highest level reached" }).min(0),
});
