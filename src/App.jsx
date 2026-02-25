import { Suspense } from 'react'
import './App.css'
import Bottles from './Components/Bottles/Bottles'
// import { add, diff, mul } from './Components/math/math'

function App() {

  // const sum=add(2,5)
  // const subs=diff(5,2)
  // const gunfool=mul(2,5)
  // console.log(sum,subs,gunfool)

  // const bottol=[
  //   {id:1,name:"Pink bottol",price:250,color:"pink"},
  //   {id:2,name:"Pink bottol",price:250,color:"pink"},
  //   {id:3,name:"Pink bottol",price:250,color:"pink"},
  //   {id:4,name:"Pink bottol",price:250,color:"pink"},
  //   {id:5,name:"Pink bottol",price:250,color:"pink"},
  // ]

  const bottlesPromise=fetch("https://raw.githubusercontent.com/ProgrammingHero1/awesome-water-bottles/refs/heads/main/public/bottles.json")
  .then(res=>res.json())


  return (
    <>
      <h1>Vite React</h1>
      <Suspense fallback={<h2>Bottles are loading ......</h2>}>
        <Bottles bottlesPromise={bottlesPromise}></Bottles>
      </Suspense>
    </>
  )
}

export default App
