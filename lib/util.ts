export const today=(d=new Date())=>d.toLocaleDateString('sv')
export function streak(days:string[]){let n=0;const d=new Date();if(!days.includes(today(d)))d.setDate(d.getDate()-1);while(days.includes(today(d))){n++;d.setDate(d.getDate()-1)}return n}
