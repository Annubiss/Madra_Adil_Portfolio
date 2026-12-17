import { MathUtils } from "three"

const minHeight = 0.3
const maxHeight = 1.5

export function getTerrainHeight(x: number, z: number) {
    const wave = (Math.sin(x * 0.5) + Math.sin(z * 0.6)) / 2

    return MathUtils.mapLinear(wave, -1, 1, minHeight, maxHeight)
    
}