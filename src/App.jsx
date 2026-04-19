import React, { useEffect, useState } from 'react'
import axios from "axios"
import Card from './components/Card'

const App = () => {
  useState()
  const [userData, setUserData] = useState([])
  const [index, setindex] = useState(1)
  const getdata = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=35`)
    setUserData(response.data)
  }
  useEffect(function () {
    getdata()
  }, [index])
  let printUserData = <h3 className='text-gray-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading...</h3>
  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return <div key={idx}>
        <Card elem={elem} />
      </div >
    })
  }
  return (
    <div className='bg-linear-to-r from-blue-900 via-gray-700 to-black overflow-auto text-white  h-screen '>
      <h1 className='flex justify-center m-6 text-4xl font-bold'>Gallery Application</h1>
      <div className='flex flex-wrap gap-4 px-20'>
        {printUserData}
      </div>
      <div className='flex justify-center gap-3 items-center p-4'>
        <button
          style={{ opacity: index == 1 ? 0.5 : 1 }}
          className='bg-amber-500 px-4 py-2 cursor-pointer rounded active:scale-95 text-black m-2' onClick={() => {
            if (index > 1) {
              setindex(index - 1)
              setUserData([])
            }
          }}
        >Prev</button>
        <h2>Page {index}</h2>
        <button className='bg-amber-500 px-4 py-2 cursor-pointer active:scale-95 rounded m-2 text-black' onClick={() => {
          setindex(index + 1)
          setUserData([])
        }}
        >Next</button>
      </div>
    </div>
  )
}

export default App