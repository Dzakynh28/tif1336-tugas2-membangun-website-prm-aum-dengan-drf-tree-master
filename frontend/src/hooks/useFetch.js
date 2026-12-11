import { useEffect, useState } from "react";

function useFetch(fetcher) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const result = await fetcher();

        if (active) {
          setData(result);
        }
      } catch (err) {
        if (active) {
          setError(err);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      active = false;
    };
  }, [fetcher, attempt]);

  const refetch = () => {
    setAttempt((previous) => previous + 1);
  };

  return {
    data,
    loading,
    error,
    refetch,
  };
}

export default useFetch;
