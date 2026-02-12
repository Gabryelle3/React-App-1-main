import { useState, useCallback } from "react"

export default function Sidebar({ initialMenuItems }) {
  // state for new item input
  const [newMenuItem, setNewMenuItem] = useState("")
  // state for current menu items
  const [menuItems, setMenuItems] = useState(initialMenuItems)
  // state for filter input
  const [filter, setFilter] = useState("")

  // add new item to menu
  const addMenuItem = useCallback(() => {
    if (newMenuItem.trim() === "") return
    setMenuItems((prevItems) => [...prevItems, newMenuItem])
    setNewMenuItem("")
  }, [newMenuItem])

  // filter menu items by input
  const filteredMenuItems = menuItems.filter((item) => {
    if (!filter) return true
    const regex = new RegExp(filter, "i")
    return regex.test(item)
  })
//div to make it centered and also customize the color for a pop
  return (
    <div
      style={{
        backgroundColor: "#ffc0cb", // pink background to make more girly
        padding: "40px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      {/* input for new menu item */}
      <input
        type="text"
        value={newMenuItem}
        onChange={(e) => setNewMenuItem(e.target.value)}
        placeholder="new menu item"
        style={{ marginBottom: "10px", padding: "5px", width: "200px" }}
      />
      {/* button to add item */}
      <button
        onClick={addMenuItem}
        style={{ marginBottom: "20px", padding: "5px 10px" }}
      >
        add item
      </button>
      {/* input for filtering menu items */}
      <input
        type="text"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="filter by..."
        style={{ marginBottom: "20px", padding: "5px", width: "200px" }}
      />
      {/* display menu items */}
      <ul style={{ listStyle: "none", padding: 0, textAlign: "center" }}>
        {filteredMenuItems.map((item, index) => (
          <li key={index} style={{ marginBottom: "5px" }}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
