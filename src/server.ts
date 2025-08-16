import * as http from "http";
import {filterEpController, getPodcasts} from "./controllers/podcastController";
import { URL } from "url";
import { Routes } from "./routes/routes";
import { HttpMethods } from "./utils/httpMethods";
import { HttpStatusCodes } from "./utils/httpStatuscode";


const server = http.createServer(async (req: http.IncomingMessage, res: http.ServerResponse) => {
    
    if (!req.url) {
        res.writeHead(HttpStatusCodes.BAD_REQUEST, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "URL inválida" }));
        return;
    }

    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;

    if (req.method === HttpMethods.GET && pathname === Routes.PODCASTS) {
        await getPodcasts(req, res);
    } else if (req.method === HttpMethods.GET && pathname === Routes.PODCASTS_FILTER) {
        await filterEpController(req, res);
    } else {
        res.writeHead(HttpStatusCodes.NOT_FOUND, { "Content-Type": "application/json" });
    }
});

server.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});