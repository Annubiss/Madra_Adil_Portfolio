export function getTerrainTypes(height: number) {
    if(height <= 0.6) return "sand"
    if(height <= 1.1) return "grass"
    if(height <= 1.6) return "wheat"
    if(height <= 2.8) return "rock"

    return "snow"
}