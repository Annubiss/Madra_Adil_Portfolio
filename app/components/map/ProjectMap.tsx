import { useEffect, useRef } from "react"
import { CylinderGeometry, Mesh, MeshLambertMaterial, PerspectiveCamera, Scene, WebGLRenderer, DirectionalLight, HemisphereLight } from "three"
import { getTerrainHeight } from "./getTerrainHeight"
import { getTerrainTypes } from "./getTerrainTypes"
import { terrainColors } from "./terrainColors"
import { isLand } from "./isLand"

export function ProjectMap() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if(!canvas) return

        const scene = new Scene()
        const geometry = new CylinderGeometry(0.97, 0.97, 1, 6)
        geometry.translate(0, 0.5, 0)
        
        const hexagonWidth = Math.sqrt(3)
        const rowDistance = 1.5

        const materials = {
            sand: new MeshLambertMaterial({color: terrainColors.sand, flatShading: true}),
            grass: new MeshLambertMaterial({color: terrainColors.grass, flatShading: true}),
            wheat: new MeshLambertMaterial({color: terrainColors.wheat, flatShading: true}),
            rock: new MeshLambertMaterial({color: terrainColors.rock, flatShading: true}),
            snow: new MeshLambertMaterial({color: terrainColors.snow, flatShading: true}),
        }

        

        for(let row = -6; row <= 6; row ++) {
            const rowOffset = row % 2 !== 0 ? hexagonWidth / 2 : 0
            for(let column = -8; column <= 8; column ++){
                const hexagonPosX = column * hexagonWidth + rowOffset
                const hexagonPosZ = row * rowDistance
                const land = isLand(hexagonPosX, hexagonPosZ)
                if(!land) continue
                const height = getTerrainHeight(hexagonPosX, hexagonPosZ)
                const terrainType = getTerrainTypes(height)
                const material = materials[terrainType]

                const hexagon = new Mesh(geometry, material)
                hexagon.position.x = hexagonPosX
                hexagon.position.z = hexagonPosZ
  
                hexagon.scale.y = height
                hexagon.castShadow = true
                hexagon.receiveShadow = true
                scene.add(hexagon)

            }
        }
        

        const sun = new DirectionalLight("#FFF0D2", 3)
        sun.position.set(-20, 20, -10)
        sun.castShadow = true
        sun.shadow.camera.left = -15
        sun.shadow.camera.right = 15
        sun.shadow.camera.top = 15
        sun.shadow.camera.bottom = -15
        sun.shadow.mapSize.set(2048, 2048)
        scene.add(sun)

        const sky = new HemisphereLight("#EAF6FF", "#C9A27C", 1.5)
        scene.add(sky)


        const camera = new PerspectiveCamera(22, canvas.clientWidth / canvas.clientHeight, 0.1, 100)
        camera.position.set(0, 32, 38)
        camera.lookAt(0, 0, 0)

        

        const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true})
        renderer.setSize(canvas.clientWidth, canvas.clientHeight, false)
        renderer.shadowMap.enabled = true
        renderer.render(scene, camera)

       

        
        return () => {
            geometry.dispose()
            Object.values(materials).forEach((material) => material.dispose())
            renderer.dispose()
        }
    },[])

    return (
        <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="h-96 w-full block"
        >

        </canvas>

        
    )
}