import React from 'react'
import Header from './Header'

export default function App() {
  return (
    <div>
      <h1>Hoc component</h1>
      <Header></Header>
      <div className='banner'>
        phan quang cao
      </div>
      <div className='content'>
        noi dung trang web
      </div>
      <div className='footer'>
        phan chan trang

      </div>
    </div>
  )
}
