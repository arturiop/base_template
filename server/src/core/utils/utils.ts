// import * as pge from "pg-escape";
// export const pgs = (s: any) => pge.literal(String(s));

export const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
