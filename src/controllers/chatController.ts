import { Request, Response } from "express";

export async function sendMessage(req: Request, res: Response) {
  try {
    const body = req.body;
    console.log(body);

    return;
  } catch (err: any) {
    console.error(err);
  }
}
