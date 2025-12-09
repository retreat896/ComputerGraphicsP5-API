import { Bool, OpenAPIRoute } from 'chanfana';
import { z } from 'zod';
import { SCORE, type AppContext } from '../types';

export class TaskCreate extends OpenAPIRoute {
    schema = {
        tags: ['Tasks'],
        summary: 'Create a new Task',
        request: {
            body: {
                content: {
                    'application/json': {
                        schema: z.object({
                            username: z.string().min(1).max(30),
                            highscore: z.number().min(0),
                            highlevel: z.number().min(0),
                            uuid: z.string(),
                        }),
                    },
                },
            },
        },
        responses: {
            '200': {
                description: 'Returns the created task',
                content: {
                    'application/json': {
                        schema: z.object({
                            series: z.object({
                                success: Bool(),
                                result: z.object({
                                    success: Bool(),
                                    SCORE,
                                }),
                            }),
                        }),
                    },
                },
            },
        },
    };

    async handle(c: AppContext) {
        const data = await c.req.json();
        console.log('Received data:', data);

        if (!data) {
            return { success: false, error: 'Invalid request body' };
        }

        // Check if uuid already exists
        const existing = await c.env.DB.prepare('SELECT * FROM webGame WHERE uuid = ?').bind(data.uuid).first();

        let result;

        if (existing) {
            // Update only if new score/level is higher
            if (data.highscore > existing.highscore || data.highlevel > existing.highlevel) {
                result = await c.env.DB.prepare('UPDATE webGame SET username = ?, highscore = ?, highlevel = ? WHERE uuid = ?').bind(data.username, data.highscore, data.highlevel, data.uuid).run();
            } else {
                result = { unchanged: true };
            }
        } else {
            // Insert if no existing record for this uuid
            result = await c.env.DB.prepare('INSERT INTO webGame (uuid, username, highscore, highlevel) VALUES (?, ?, ?, ?)').bind(data.uuid, data.username, data.highscore, data.highlevel).run();
        }

        // Return updated scores
        return {
            success: true,
            scores: await c.env.DB.prepare('SELECT * FROM webGame')
                .all()
                .then((res) => res.results),
            result,
        };
    }
}
