import React, { useState } from "react";

const Counter = () => {
    const [count, setCount] = useState(0);

    return (
        <div className="mt-3 mb-3">
            <h4>ตัวนับ: {count}</h4>

            <button
                className="btn btn-primary btn-sm me-2"
                onClick={() => setCount(count + 1)}
            >
                เพิ่ม
            </button>

            <button
                className="btn btn-secondary btn-sm"
                onClick={() => setCount(count - 1)}
            >
                ลด
            </button>
        </div>
    );
};

export default Counter;