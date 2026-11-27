import { useEffect } from "react"

// Precarga las imagenes del capitulo para que el cambio de escena sea instantaneo.
export function usePreloadImages(urls: string[]) {
  const key = urls.join("|")

  useEffect(() => {
    if (!key) return
    for (const url of key.split("|")) {
      const image = new Image()
      image.src = url
    }
  }, [key])
}
