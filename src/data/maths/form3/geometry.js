import { T } from '../../mtq.js'
import { step } from './shared.js'

// Coordinates use the SVG convention (y increases down the page).
export const rad = degrees => degrees * Math.PI / 180
export const polar = ([x,y], r, deg) => [x+r*Math.cos(rad(deg)), y+r*Math.sin(rad(deg))]
export const shift = ([x,y],dx,dy) => [x+dx,y+dy]
export const middle = ([x,y],[u,v]) => [(x+u)/2,(y+v)/2]
export const line = (...points) => ({ d:'M'+points.join(' L') })
export const label = (at,text) => ({at,text:T(text)})
export const dot = at => ({at})
export const circle = (at,r) => ({at,r})
export const frame = (en,ms,...marks) => ({ caption:T([en,ms]),marks })
export const figure = (base,frames,h=216) => ({
  kind:'geometry', base,frames,h,caption:T(['Diagram 1 · Not to scale','Rajah 1 · Tidak mengikut skala']),
})
export function arc(c,r,start,delta) {
  return {d:`M${polar(c,r,start)} A${r} ${r} 0 ${Math.abs(delta)>180?1:0} ${delta>0?1:0} ${polar(c,r,start+delta)}`}
}
const direction = ([x,y],[u,v]) => Math.atan2(v-y,u-x)*180/Math.PI
export function angle(a,v,b,text,r=17,offset=33,solution) {
  const start=direction(v,a), delta=(direction(v,b)-start+540)%360-180
  return [arc(v,r,start,delta),{...label(polar(v,offset,start+delta/2),text),solution}]
}
export function square(a,v,b,r=10) {
  const u=polar(v,r,direction(v,a)), w=polar(v,r,direction(v,b))
  return line(u,shift(u,w[0]-v[0],w[1]-v[1]),w)
}
export const choices = (answer,others,format=String) =>
  [...new Set([answer,...others].map(format))].slice(0,4)

// One visual cue for the question, one for the rule, then one per calculation.
export function lesson({base, focus, method, moves, h, context, stemBox, caption, ...task}) {
  const drawing = figure(base, [frame(...focus), frame(...method),
    ...moves.map(([en,ms,expr,...marks]) => frame(en,ms,...marks))], h)
  if (stemBox) drawing.stemBox = stemBox
  if (caption) drawing.caption = T(caption)
  return {
    ...task,
    prompt:task.prompt.map((s,i)=>context ? context[i]+' '+s : s),
    figure:drawing,
    work: moves.map(([en,ms,expr]) => step(en,ms,expr)),
  }
}
