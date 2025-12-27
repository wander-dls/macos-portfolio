import {Dock, Navbar, Welcome} from "@components"
import { Portfolio, Terminal } from "@windows"
import { Draggable } from "gsap/Draggable"
import gsap from "gsap"

gsap.registerPlugin(Draggable)

const App = () => {
  return (
    <main>
      <Navbar />
      <Welcome />
      <Dock />

      <Terminal />
      <Portfolio />
    </main>
  )
}
export default App
