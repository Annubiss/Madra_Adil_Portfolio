import { MathUtils } from "three"

const minHeight = 0.3
const maxHeight = 1.5

const mountainWidth = 6
const mountainDepth = 3

const mountainPosZ = -4
const peakHeight = 3.5

export function getTerrainHeight(x: number, z: number) {
    const wave = (Math.sin(x * 0.5) + Math.sin(z * 0.6)) / 2
    const distanceFromPeak = Math.hypot(x / mountainWidth, (z - mountainPosZ) / mountainDepth)
    const mountainHeight = Math.max(0, 1 - distanceFromPeak) * peakHeight

    const hillHeigh = MathUtils.mapLinear(wave, -1, 1, minHeight, maxHeight)
    

    return hillHeigh + mountainHeight
    
}