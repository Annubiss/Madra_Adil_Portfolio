export function getTerrainTypes(height: number) {
    if(height <= 0.6) return "sand"
    if(height <= 1.1) return "grass"

    return "wheat"
}