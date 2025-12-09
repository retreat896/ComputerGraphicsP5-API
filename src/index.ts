import { fromHono } from "chanfana";
import { Hono } from "hono";
import { TaskCreate } from "./endpoints/taskCreate";
import { TaskList } from "./endpoints/taskList";
import { cors } from "hono/cors"; // Import the CORS middleware

// Start a Hono app
const app = new Hono<{ Bindings: Env }>();

//bind DB to context

// Use the Hono CORS middleware to allow any origin, methods, and headers
app.use(
	"*",
	cors({
		origin: "*", // Allows all origins
		allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"], // Explicitly allow common methods
		allowHeaders: ["Content-Type", "Authorization"], // Explicitly allow common headers
	})
);

// Setup OpenAPI registry
const openapi = fromHono(app, {
	docs_url: "/",
});

// Register OpenAPI endpoints
openapi.get("/scores", TaskList);
openapi.post("/addScore", TaskCreate);


// You may also register routes for non OpenAPI directly on Hono
// app.get('/test', (c) => c.text('Hono!'))

// Export the Hono app
export default app;
