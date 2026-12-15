import { useEffect, useRef } from "react"
import { CylinderGeometry, Mesh, MeshBasicMaterial, PerspectiveCamera, Scene, WebGLRenderer } from "three"
import { rendererReference } from "three/src/nodes/accessors/RendererReferenceNode.js"

export function ProjectMap() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if(!canvas) return

        const scene = new Scene()
        const geometry = new CylinderGeometry(1, 1, 0.5, 6)
        const material = new MeshBasicMaterial({color: "#9AA644" })
        const hexagon = new Mesh(geometry, material)
        scene.add(hexagon)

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