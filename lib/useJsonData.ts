import { useEffect, useState } from "react"

export function useJsonData<T>(file: string) {
  const [data, setData] = useState<T[]>([])

  useEffect(() => {
    fetch(`/api/data?file=${file}`)
      .then((res) => res.json())
      .then((d) => setData(d))
  }, [file])

  return [data, setData] as const
}
