import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function createShapeGeometry(type) {
    switch (type) {
        case 'balok':
            return new THREE.BoxGeometry(2.8, 1.5, 1.8)
        case 'prisma':
            // Prisma segitiga (Cylinder 3 sisi)
            return new THREE.CylinderGeometry(1.4, 1.4, 2.2, 3)
        case 'limas-segitiga':
            // Limas segitiga (Cone 3 sisi)
            return new THREE.ConeGeometry(1.5, 2.3, 3)
        case 'limas-segiempat':
            // Limas segiempat (Cone 4 sisi)
            return new THREE.ConeGeometry(1.6, 2.3, 4)
        case 'kubus':
        default:
            return new THREE.BoxGeometry(2, 2, 2)
    }
}

export default function ShapeViewer3D({
    shape = 'kubus',
    color = 0x38bdf8,
    autoRotate = true,
}) {
    const containerRef = useRef(null)

    useEffect(() => {
        const container = containerRef.current
        if (!container) return

        const width = container.clientWidth || 320
        const height = container.clientHeight || 240

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
        camera.position.set(0, 1.2, 5.2)
        camera.lookAt(0, 0, 0)

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
        renderer.setSize(width, height)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
        container.innerHTML = ''
        container.appendChild(renderer.domElement)

        // Pencahayaan lembut
        const ambient = new THREE.AmbientLight(0xffffff, 0.75)
        scene.add(ambient)

        const dirLight = new THREE.DirectionalLight(0xfff7ed, 0.9)
        dirLight.position.set(4, 6, 5)
        scene.add(dirLight)

        // Bangun ruang + garis rusuk
        const geometry = createShapeGeometry(shape)
        const material = new THREE.MeshStandardMaterial({
            color,
            roughness: 0.45,
            metalness: 0.05,
            transparent: true,
            opacity: 0.88,
            flatShading: true,
        })

        const mesh = new THREE.Mesh(geometry, material)
        const edges = new THREE.EdgesGeometry(geometry)
        const lineMat = new THREE.LineBasicMaterial({ color: 0xffffff })
        const wireframe = new THREE.LineSegments(edges, lineMat)

        const group = new THREE.Group()
        group.add(mesh)
        group.add(wireframe)
        scene.add(group)

        // Kontrol drag sentuh & mouse (tanpa perlu OrbitControls berat)
        let isDragging = false
        let lastX = 0
        let lastY = 0

        const onPointerDown = (e) => {
            isDragging = true
            lastX = e.clientX
            lastY = e.clientY
        }

        const onPointerMove = (e) => {
            if (!isDragging) return
            const dx = e.clientX - lastX
            const dy = e.clientY - lastY
            group.rotation.y += dx * 0.012
            group.rotation.x += dy * 0.012
            lastX = e.clientX
            lastY = e.clientY
        }

        const onPointerUp = () => {
            isDragging = false
        }

        const dom = renderer.domElement
        dom.style.touchAction = 'none'
        dom.style.cursor = 'grab'
        dom.addEventListener('pointerdown', onPointerDown)
        window.addEventListener('pointermove', onPointerMove)
        window.addEventListener('pointerup', onPointerUp)

        const handleResize = () => {
            if (!container) return
            const w = container.clientWidth || 320
            const h = container.clientHeight || 240
            camera.aspect = w / h
            camera.updateProjectionMatrix()
            renderer.setSize(w, h)
        }
        window.addEventListener('resize', handleResize)

        let frameId
        const animate = () => {
            frameId = requestAnimationFrame(animate)
            if (autoRotate && !isDragging) {
                group.rotation.y += 0.008
            }
            renderer.render(scene, camera)
        }
        animate()

        return () => {
            cancelAnimationFrame(frameId)
            window.removeEventListener('resize', handleResize)
            dom.removeEventListener('pointerdown', onPointerDown)
            window.removeEventListener('pointermove', onPointerMove)
            window.removeEventListener('pointerup', onPointerUp)
            geometry.dispose()
            material.dispose()
            edges.dispose()
            lineMat.dispose()
            renderer.dispose()
        }
    }, [shape, color, autoRotate])

    return <div ref={containerRef} className="w-full h-full" />
}