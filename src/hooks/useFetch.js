import { useState, useEffect} from "react";

export default function useFetch(url, opts) {
    const [loading, setLoading] = useState(true)
    const [result, setResult] = useState(null)
    const [error, setError] = useState(null)

    useEffect(() => {
        (async () => {
            try{
                const res = await fetch(url, opts);
                const json = await res.json();
                setLoading(false)
                setResult(json);
            }catch (err){
                setError(err)
                setLoading(false);
            }
        })()
    }, [opts, url]);

    return { loading, result, error };
}