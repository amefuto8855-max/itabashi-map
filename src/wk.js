// 裏で動く側（worker）を作る。中身は、組み立てのときに文字として埋め込まれる
import WK from './worker.txt';
let u = null; export const spawn = () => new Worker(u || (u = URL.createObjectURL(new Blob([WK], { type: 'text/javascript' })))), free = () => { if (u) { URL.revokeObjectURL(u); u = null; } };
