const islandHalfWidth = 12
const islandHalfDepth = 8

export function isLand(x: number, z: number) {
    return Math.hypot(x / islandHalfWidth, z / islandHalfDepth) < 1
}