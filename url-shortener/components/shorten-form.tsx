
'use client';
import React from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
export default function ShortenForm() {

  const [url, setUrl] = React.useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    console.log('URL to shorten:', url)
  }
  return (
    <form onSubmit={handleSubmit} className='mb-4'>
      <div className='space-y-4'>
        <Input
          className='h-12'
          type='url'
          placeholder='Enter URL to shorten'
          required
        />
        <Button className='w-full p-2' type='submit'>
          Shorten URL
        </Button>
      </div>
    </form>

  )
}
