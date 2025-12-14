// 3. Хук useLocalStorageArray()

import { useState, useEffect, use } from 'react';

function useLocalStorageArray(key, initialValue = []) {

    const [array, setArray] = useState(()=>{
        const storedValue = localStorage.getItem(key);
        return storedValue ? JSON.parse(storedValue) : initialValue;
    })

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(array));
    }, [key, array]);

    //add
    const add = (item) => {
        setArray((prevArray) => [...prevArray, item]);
    }

    //remove
    const remove = (item) => {
        setArray((prevArray) => prevArray.filter((i) => i !== item));
    }

    return [array, add, remove];
}
export default useLocalStorageArray;