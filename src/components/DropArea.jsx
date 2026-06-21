import React, { useState } from 'react'
import './DropArea.css'
const DropArea = ({ onDrop }) => {
    const [showDrop, setShowDrop] = useState(false);
    return (
        <section className={showDrop ? "drop_area" : "hide_drop"}
            onDragEnter={() => setShowDrop(true)}
            onDrop={() => {
                onDrop();
                setShowDrop(false);
            }
            }
            onDragOver={e =>e.preventDefault()}
            onDragLeave={() => setShowDrop(false)
            }>Drop Here</section>
    )
}

export default DropArea