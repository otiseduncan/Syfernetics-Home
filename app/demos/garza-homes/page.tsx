import { GarzaDemo, garzaMetadata } from '@/components/GarzaDemo'

export const metadata = garzaMetadata('homes')

export default function Page() {
  return <GarzaDemo kind="homes" />
}
