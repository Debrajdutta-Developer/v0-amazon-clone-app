"use client"

import { useEffect } from "react"
import { useCartStore } from "@/lib/store"

export function useStoreHydration() {
  useEffect(() => {
    useCartStore.persist.rehydrate()
  }, [])
}
