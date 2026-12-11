import {GarzaDemo} from '@/components/GarzaDemo'
import type {Metadata} from 'next'
export const metadata:Metadata={title:'Garza Auto Sales — Syfernetics Concept Demo',description:'Unofficial Syfernetics concept demonstration for a used vehicle dealership.',robots:{index:false,follow:false}}
export default function Page(){return <GarzaDemo kind="auto"/>}
