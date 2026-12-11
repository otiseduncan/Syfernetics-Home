import {GarzaDemo} from '@/components/GarzaDemo'
import type {Metadata} from 'next'
export const metadata:Metadata={title:'Garza Mobile Home Sales — Syfernetics Concept Demo',description:'Unofficial Syfernetics concept demonstration for a manufactured home dealership.',robots:{index:false,follow:false}}
export default function Page(){return <GarzaDemo kind="homes"/>}
