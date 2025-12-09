import { Bool, contentJson, Num, OpenAPIRoute } from "chanfana";
import { z } from "zod";
import { SCORE, type AppContext } from "../types";

export class TaskList extends OpenAPIRoute {
	schema = {
		tags: ["Tasks"],
		summary: "List Tasks",
		request: {
		},
		responses: {
			"200": {
				description: "A list of tasks",
				content: {
					"application/json": {
						schema: z.object({
							success: z.literal(true),
							scores: z.array(SCORE),
						}),
					},
				},
			},
		},
	};

	async handle(c: AppContext) {
		console.log("Fetching scores from database");
		return {
			success: true,
			scores: await c.env.DB.prepare("SELECT * FROM webGame").all().then((res) => res.results),
		};
	}
}
