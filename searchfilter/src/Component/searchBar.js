import { React, useState, useEffect } from "react";

const SearchBar = () => {
    const [item, setItem] = useState([
        "React",
        "Angular",
        "Vue",
        "Svelte",
        "Next.js",
        "Node.js"
    ])
    const [filteredItems, setFilteredItems] = useState(item);
    const [input, setInput] = useState("");
    console.log(item)

    useEffect(() => {
        let timer;
        function handleSearch() {
            console.log("Searching for:", input);
            if (input === "") {
                setFilteredItems(item);
            }
            else {
                const filterItems = item.filter((item) => item.toLowerCase().includes(input.toLowerCase()));
                setFilteredItems(filterItems);
            }

        }
        timer = setTimeout(() => handleSearch(), 300);
        return () => clearTimeout(timer);
    }, [input])
    return (
        <div>
            <input type="text" placeholder="Search here ..." value={input} onChange={(e) => setInput(e.target.value)} />

            {
                filteredItems.map((item, index) => (<div key={item}>{item}</div>))
            }
        </div>
    )
}

export default SearchBar;