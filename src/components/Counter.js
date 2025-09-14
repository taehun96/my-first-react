// 컴포넌트 분리해서 사용
import { useState } from "react"; //useState tab하면 불러와짐

export default function Counter() {
  // count : 상태
  // setCount : count의 값을 업데이트하는 함수
    const [count, setCount] = useState(0);

    const handleButtonClcik = (option) => {
        if (option === "plus")  setCount((prev) => prev + 1);
        else if (option === "minus")  setCount((prev) => prev - 1);
        else if (option === "reset")  setCount(0);
    }

    return (
        <div>
        <div>현재값 : {count}</div>
        <button onClick={() => handleButtonClcik("minus")}>-1 감소</button>
        <button onClick={() => handleButtonClcik("reset")}>초기화</button>
        <button onClick={() => handleButtonClcik("plus")}>+1 증가</button>
        </div>
    );
}