/** Inside width of a ring in millimetres, turned into the sizes people know. */
export const us=d=>Math.round((d-11.63)/.8128*2)/2;
export const uk=d=>{const n=Math.round((d*Math.PI-37.8)/1.25*2)/2;if(n<0||n>25.5)return'?';return String.fromCharCode(65+Math.floor(n))+(n%1?'½':'')};
