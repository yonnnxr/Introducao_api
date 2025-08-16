import {IncomingMessage, ServerResponse } from "http";
import { listEp } from "../services/listEp";
import { filterEp } from "../services/filterEp";
import { URL } from "url";

export async function getPodcasts (req: IncomingMessage, res: ServerResponse) {
    try {
        const data = await listEp();
        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({
            success: true,
            data: data
        }));
    } catch (error) {
        console.error('Erro ao buscar podcasts:', error);
        res.writeHead(500, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({
            success: false,
            message: 'Erro interno do servidor'
        }));
    }
}

export async function filterEpController (req: IncomingMessage, res: ServerResponse) {
    try {
        if (!req.url) {
            res.writeHead(400, {'Content-Type': 'application/json'});
            res.end(JSON.stringify({
                success: false,
                message: 'URL inválida'
            }));
            return;
        }

        const url = new URL(req.url, `http://${req.headers.host}`);
        const podcastName = url.searchParams.get('p') || '';
        
        const content = await filterEp(podcastName);

        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({
            success: true,
            data: content
        }));
    } catch (error) {
        console.error('Erro ao filtrar episódios:', error);
        res.writeHead(500, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({
            success: false,
            message: 'Erro interno do servidor'
        }));
    }
}
    