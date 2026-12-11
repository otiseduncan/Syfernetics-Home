import { GarzaDemo, garzaMetadata } from '@/components/GarzaDemo'

export const metadata = garzaMetadata('auto')

export default function Page() {
  return <GarzaDemo kind="auto" />
}
