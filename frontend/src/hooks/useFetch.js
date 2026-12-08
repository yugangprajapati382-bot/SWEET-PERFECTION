import { useEffect, useState } from "react";
import { api, errMsg } from "../services/api.js";

// GET helper with loading + error state. Call reload() after a change.
export default function useFetch(url, params) {
  const [state, setState] = useState({ data: null, loading: true, error: "" });
  const [tick, setTick] = useState(0);
  const key = url + JSON.stringify(params || {});

  useEffect(() => {
    let live = true;
    setState((s) => ({ ...s, loading: true }));
    api.get(url, { params })
      .then((r) => live && setState({ data: r.data, loading: false, error: "" }))
      .catch((e) => live && setState({ data: null, loading: false, error: errMsg(e) }));
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, tick]);

  return { ...state, reload: () => setTick((t) => t + 1) };
}
