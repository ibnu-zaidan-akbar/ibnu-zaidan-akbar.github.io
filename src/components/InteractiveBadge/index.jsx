'use client'

import dynamic from 'next/dynamic'

const App = dynamic(() => import('./App'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-transparent">
      <span className="text-white text-center tracking-widest text-md">Memuat elemen</span>
    </div>
  ),
})

export default function Badge3D() {
  return <App />
}