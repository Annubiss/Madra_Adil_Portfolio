import { useEffect, useRef } from "react"
import { CylinderGeometry, Mesh, MeshLambertMaterial, PerspectiveCamera, Scene, WebGLRenderer, DirectionalLight, HemisphereLight } from "three"
import { rendererReference } from "three/src/nodes/accessors/RendererReferenceNode.js"
import { getTerrainHeight } from "./getTerrainHeight"

export function ProjectMap() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if(!canvas) return

        const scene = new Scene()
        const geometry = new CylinderGeometry(0.97, 0.97, 0.5, 6)
        geometry.translate(0, 0.5, 0)
        const material = new MeshLambertMaterial({color: "#9AA644", flatShading: true })
        const hexagonWidth = Math.sqrt(3)
        const rowDistance = 1.5

        

        

        for(let row = -3; row <= 3; row ++) {
            const rowOffset = row % 2 !== 0 ? hexagonWidth / 2 : 0
            for(let column = -3; column <= 3; column ++){
                const hexagon = new Mesh(geometry, material)
                hexagon.position.x = column * hexagonWidth + rowOffset
                hexagon.position.z = row * rowDistance

                
                
                const height = getTerrainHeight(hexagon.position.x, hexagon.position.z)
                hexagon.scale.y = height
                scene.add(hexagon)
            }
        }
        // const hexagon = new Mesh(geometry, material)
        // hexagon.position.x = 2
        // scene.add(hexagon)

        const sun = new DirectionalLight("#FFF0D2", 3)
        sun.position.set(-4, 6, 3)
        scene.add(sun)

        const sky = new HemisphereLight("EAF6FF", "#C9A27C", 1.5)
        scene.add(sky)


        const camera = new PerspectiveCamera(22, canvas.clientWidth / canvas.clientHeight, 0.1, 100)
        camera.position.set(0, 14, 20)
        camera.lookAt(0, 0, 0)

        

        const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true})
        renderer.setSize(canvas.clientWidth, canvas.clientHeight, false)
        renderer.render(scene, camera)

       

        
        return () => {
            geometry.dispose()
            material.dispose()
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