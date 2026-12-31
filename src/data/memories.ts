import {profile} from '../library'
const records=profile.malvern
import type {Area} from './maps'
const sites:[Area,string,number,number,string][]=[
 ['home','Mailbox',430,315,'mail'],
 ['adam','Photo album',258,347,'painted'],
 ['cara','Our Third Date',263,276,'heart'],
 ['cara','Keepsake',72,329,'heart'],
 ['shops','First bouquet',134,146,'bouquet'],
 ['cara','Birthday cake',90,227,'cake'],
 ['cara','Pineapple burger',94,178,'burger'],
 ['river','Dress up · Midnight Bar',63,133,'dress'],
 ['shops','Coat · Pizza shop',309,145,'coat'],
 ['river','Riverside bench',99,187,'painted'],
 ['cara','Wings & steamed eggs',173,158,'meal'],
 ['river','Friday Saturday Sunday',172,129,'painted'],
 ['cara','Flight tickets',260,337,'laptop'],
 ['park','Soccer ball',289,134,'ball'],
 ['river','Tacos & beer',269,132,'beer'],
 ['park','Dandelion',100,216,'wish'],
 ['street','Johns Hopkins · Road trip',349,216,'painted'],
 ['river','Laser Wolf',342,131,'ice'],
 ['shops','Market basket',244,242,'basket'],
 ['park','Airport · Departure',337,238,'case']
]
export const memories=sites.map(([area,title,x,y,icon],i)=>{
 const day=['03-12','03-16','03-21','03-26','04-01','04-06','04-10','04-11','04-12','04-13','04-14','04-16','04-17','04-22','04-23','04-25','04-26','04-29','04-30','05-02'][i]
 const date='2025-'+day
 return {area,id:records.find(m=>m.date===date)!.id,date,event:records.filter(m=>m.date===date).map(m=>m.title).join(" · "),title,coordinates:{x,y},icon,photos:[] as string[]}
})
export type Memory=typeof memories[number]
