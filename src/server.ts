import express from "express";
import routes from "./Routes/MainRoutes";
import { AppError } from "./Common/AppError";
import { errorHandler } from "./Middlewares/ErrorMiddleware";
import swaggerUi from "swagger-ui-express";
import { GenerateSwagger } from "./Config/Swagger";


const app = express();

async function StartServer() {

    app.use(express.json());

    const swaggerSpec = await GenerateSwagger();

   app.use("/swagger", swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    swaggerOptions: {
        docExpansion: "none",
        defaultModelsExpandDepth: -1,
        filter: true,
        persistAuthorization: true
    }
}));

    app.use("/api", routes);

    app.use((_req, _res, next) => {
        next(new AppError(404, "Endpoint not found"));
    });

    app.use(errorHandler);

    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
}

StartServer().catch(console.error);