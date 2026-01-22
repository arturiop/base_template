import express, { type NextFunction, type Request, type Response, type Router } from "express";

export class Echo {
    public static messageList: any[] = [];

    public static submit = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        const o = {
            time_epoch: Date.now(),
            date: new Date().toISOString(),
            url: req.url,
            method: req.method,
            headers: req.headers,
            body: req.body,
        }

        const reply = {
            ok: true,
            object: o,
        }

        this.messageList.push(o)

        res.setHeader('Content-Type', 'application/json')
        res.setHeader('Cache-Control', 'public, max-age=-1')
        res.write(JSON.stringify(reply, null, 2))
        res.end()
    }

    public static list = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        res.setHeader('Content-Type', 'application/json')
        res.setHeader('Cache-Control', 'public, max-age=-1')
        res.write(JSON.stringify(this.messageList.reverse(), null, 2))
        res.end()
    }
}


export const echoRouter: Router = express.Router();

echoRouter.post("/send", Echo.submit);
echoRouter.get("/history", Echo.list);
