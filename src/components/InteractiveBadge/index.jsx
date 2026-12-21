'use client'
import { Component } from 'react'
import Image from 'next/image'

import dynamic from 'next/dynamic'

const App = dynamic(() => import('./App'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-transparent">
      <span className="text-white text-center tracking-widest text-md">Memuat elemen</span>
    </div>
  ),
})

class BadgeBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <Image src="/foto2.webp" alt="" fill className="object-contain object-bottom"/>
    )
  }
}

export default function Badge3D() {
  return (
    <BadgeBoundary>
      <App />
    </BadgeBoundary>
  )
}