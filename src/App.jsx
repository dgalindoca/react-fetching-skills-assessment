import { useEffect, useState } from 'react'
import './App.css'

const CAT_RANDOM_FACT_URL = 'https://catfact.ninja/fact'
//const CAT_IMAGE_URL = `https://cataas.com/cat/says/${firstWord}?size=50&color=red&json=true`

function App() {
  const [fact, setFact] = useState('')
  const [image, setImage] = useState(null)

  useEffect(() => {
    retrieveFact()
  }, [])

  const retrieveFact = () => {
    fetch(CAT_RANDOM_FACT_URL)
      .then(response => response.json())
      .then(data => setFact(data.fact))
  }

  // const retrieveImage = () => {
  //   const firstWord = fact.split(' ')[0]
  //   fetch(CAT_IMAGE_URL)
  //     .then(response => {
  //       if (response.ok) {
  //         return response
  //       }
  //       throw new Error('Network response was not ok.')
  //     })
  //     .then(imageBlob => {
  //       const imageObjectURL = URL.createObjectURL(imageBlob)
  //       setImage(imageObjectURL)
  //     })
  //     .catch(error => console.error('There was a problem with the fetch operation:', error))
  // }

  return (
    <>
      <h1>Random Fact Generator</h1>
      <button onClick={retrieveFact}>
        Get Random Fact
      </button>
      { fact && <p>{fact}</p> }
      {image && <img src={image} alt="A Random Cat" />}
    </>
  )
}

export default App