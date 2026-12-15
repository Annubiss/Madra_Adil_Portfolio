import { useEffect, useRef } from "react"
import { CylinderGeometry, Mesh, MeshLambertMaterial, PerspectiveCamera, Scene, WebGLRenderer, DirectionalLight, HemisphereLight } from "three"
import { rendererReference } from "three/src/nodes/accessors/RendererReferenceNode.js"

export function ProjectMap() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if(!canvas) return

        const scene = new Scene()
        const geometry = new CylinderGeometry(1, 1, 0.5, 6)
        const material = new MeshLambertMaterial({color: "#9AA644", flatShading: true })
        const hexagon = new Mesh(geometry, material)
        scene.add(hexagon)

        const sun = new DirectionalLight("#FFF0D2", 3)
        sun.position.set(-4, 6, 3)
        scene.add(sun)

        const sky = new HemisphereLight("EAF6FF", "#C9A27C", 1.5)
        scene.add(sky)


        const camera = new PerspectiveCamera(22, canvas.clientWidth / canvas.clientHeight, 0.1, 100)
        camera.position.set(0, 5, 7)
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