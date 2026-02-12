import React from "react"
import ReactDOM from "react-dom/client"
import Sidebar from "./components/Sidebar"

// create root for rendering
const root = ReactDOM.createRoot(document.getElementById("root"))

// render sidebar with initial menu items
root.render(
  <Sidebar 
    initialMenuItems={["lady gaga", "adele", "beyoncé", "taylor swift", "rihanna"]} //my menu items
  />
)