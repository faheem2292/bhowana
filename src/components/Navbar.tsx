import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className="flex justify-center items-end space-x-4 p-4 bg-linear-to-r from-blue-500 to-purple-600 dark:bg-gray-800">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
    </div>
  )
}

export default Navbar