import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

function createShapeGeometry(type) {
    switch (type) {
        case 'balok':
            return new THREE.BoxGeometry(2.8, 1.5, 1.8)
        case 'prisma':
            return new THREE.CylinderGeometry(1.4, 1.4, 2.2, 3)
        case 'limas-segitiga':
            return new THREE.ConeGeometry(1.5, 2.3, 3)
        case 'limas-segiempat':
            return new THREE.ConeGeometry(1.6, 2.3, 4)
        case 'kubus':
        default:
            return new THREE.BoxGeometry(2, 2, 2)
    }
}

function createFacePanel(size, colorHex) {
    const geom = new THREE.PlaneGeometry(size, size)
    geom.rotateX(-Math.PI / 2)
    const mat = new THREE.MeshStandardMaterial({
        color: colorHex,
        roughness: 0.4,
        metalness: 0.05,
        transparent: true,
        opacity: 0.88,
        side: THREE.DoubleSide,
    })
    const mesh = new THREE.Mesh(geom, mat)
    const edges = new THREE.EdgesGeometry(geom)
    const lineMat = new THREE.LineBasicMaterial({ color: 0xffffff })
    const wire = new THREE.LineSegments(edges, lineMat)

    const holder = new THREE.Group()
    holder.add(mesh)
    holder.add(wire)
    return { holder, disposables: [geom, mat, edges, lineMat] }
}

function SvgFallbackViewer({ shape, unfoldProgress = 0 }) {
    const isUnfolded = shape === 'kubus' && unfoldProgress >= 0.45

    return (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
            {isUnfolded ? (
                <svg viewBox="0 0 280 210" className="w-full max-w-[280px] h-auto drop-shadow-lg">
                    {[
                        [70, 10, 'Atas'],
                        [10, 70, 'Kiri'],
                        [70, 70, 'Alas'],
                        [130, 70, 'Kanan'],
                        [190, 70, 'Tutup'],
                        [70, 130, 'Depan'],
                    ].map(([x, y, label]) => (
                        <g key={label}>
                            <rect
                                x={x}
                                y={y}
                                width="56"
                                height="56"
                                rx="4"
                                fill="rgba(56, 189, 248, 0.72)"
                                stroke="#ffffff"
                                strokeWidth="3"
                            />
                            <text
                                x={x + 28}
                                y={y + 33}
                                textAnchor="middle"
                                fill="#0f172a"
                                fontSize="12"
                                fontWeight="800"
                            >
                                {label}
                            </text>
                        </g>
                    ))}
                </svg>
            ) : (
                <svg viewBox="0 0 240 200" className="w-full max-w-[240px] h-auto drop-shadow-lg">
                    {shape === 'prisma' ? (
                        <>
                            <polygon points="60,150 120,55 180,150" fill="rgba(251,191,36,0.75)" stroke="#fff" strokeWidth="3" />
                            <polygon points="120,55 170,35 215,125 180,150" fill="rgba(245,158,11,0.55)" stroke="#fff" strokeWidth="3" />
                        </>
                    ) : shape === 'limas-segitiga' || shape === 'limas-segiempat' ? (
                        <>
                            <polygon points="120,28 50,155 135,172" fill="rgba(244,114,182,0.78)" stroke="#fff" strokeWidth="3" />
                            <polygon points="120,28 135,172 195,142" fill="rgba(167,139,250,0.68)" stroke="#fff" strokeWidth="3" />
                        </>
                    ) : shape === 'balok' ? (
                        <>
                            <polygon points="35,75 155,75 195,45 75,45" fill="rgba(52,211,153,0.85)" stroke="#fff" strokeWidth="3" />
                            <rect x="35" y="75" width="120" height="80" fill="rgba(16,185,129,0.72)" stroke="#fff" strokeWidth="3" />
                            <polygon points="155,75 195,45 195,125 155,155" fill="rgba(5,150,105,0.78)" stroke="#fff" strokeWidth="3" />
                        </>
                    ) : (
                        <>
                            <polygon points="65,65 150,65 185,38 100,38" fill="rgba(125,211,252,0.88)" stroke="#fff" strokeWidth="3" />
                            <rect x="65" y="65" width="85" height="85" fill="rgba(56,189,248,0.78)" stroke="#fff" strokeWidth="3" />
                            <polygon points="150,65 185,38 185,123 150,150" fill="rgba(14,165,233,0.82)" stroke="#fff" strokeWidth="3" />
                        </>
                    )}
                </svg>
            )}
            <p className="mt-2 text-sm font-bold text-white/80">
                Mode gambar 2D (pengganti 3D aktif)
            </p>
        </div>
    )
}

export default function ShapeViewer3D({
    shape = 'kubus',
    color = 0x38bdf8,
    autoRotate = true,
    unfoldProgress = 0,
}) {
    const containerRef = useRef(null)
    const unfoldRef = useRef(unfoldProgress)
    const [webglFailed, setWebglFailed] = useState(false)

    useEffect(() => {
        unfoldRef.current = unfoldProgress
    }, [unfoldProgress])

    useEffect(() => {
        const container = containerRef.current
        if (!container) return

        setWebglFailed(false)
        let renderer
        try {
            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
        } catch {
            setWebglFailed(true)
            return
        }

        const width = container.clientWidth || 360
        const height = container.clientHeight || 280

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
        camera.position.set(0, 2.2, 5.4)
        camera.lookAt(0, 0, 0)

        renderer.setSize(width, height)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
        container.innerHTML = ''
        container.appendChild(renderer.domElement)

        const ambient = new THREE.AmbientLight(0xffffff, 0.8)
        scene.add(ambient)

        const dirLight = new THREE.DirectionalLight(0xfff7ed, 0.9)
        dirLight.position.set(5, 8, 6)
        scene.add(dirLight)

        const group = new THREE.Group()
        scene.add(group)

        const disposables = []
        let cubeRig = null

        if (shape === 'kubus') {
            const S = 1.6
            const rigRoot = new THREE.Group()
            group.add(rigRoot)

            const bottom = createFacePanel(S, color)
            disposables.push(...bottom.disposables)
            rigRoot.add(bottom.holder)

            const frontHinge = new THREE.Group()
            frontHinge.position.set(0, 0, S / 2)
            const front = createFacePanel(S, 0x0ea5e9)
            front.holder.position.set(0, 0, S / 2)
            frontHinge.add(front.holder)
            rigRoot.add(frontHinge)
            disposables.push(...front.disposables)

            const backHinge = new THREE.Group()
            backHinge.position.set(0, 0, -S / 2)
            const back = createFacePanel(S, 0x0284c7)
            back.holder.position.set(0, 0, -S / 2)
            backHinge.add(back.holder)
            rigRoot.add(backHinge)
            disposables.push(...back.disposables)

            const topHinge = new THREE.Group()
            topHinge.position.set(0, 0, -S)
            const top = createFacePanel(S, 0x7dd3fc)
            top.holder.position.set(0, 0, -S / 2)
            topHinge.add(top.holder)
            backHinge.add(topHinge)
            disposables.push(...top.disposables)

            const rightHinge = new THREE.Group()
            rightHinge.position.set(S / 2, 0, 0)
            const right = createFacePanel(S, 0x38bdf8)
            right.holder.position.set(S / 2, 0, 0)
            rightHinge.add(right.holder)
            rigRoot.add(rightHinge)
            disposables.push(...right.disposables)

            const leftHinge = new THREE.Group()
            leftHinge.position.set(-S / 2, 0, 0)
            const left = createFacePanel(S, 0x38bdf8)
            left.holder.position.set(-S / 2, 0, 0)
            leftHinge.add(left.holder)
            rigRoot.add(leftHinge)
            disposables.push(...left.disposables)

            cubeRig = { S, rigRoot, frontHinge, backHinge, topHinge, rightHinge, leftHinge }
            group.rotation.y = 0.55
            group.rotation.x = 0.18
        } else {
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
            group.add(mesh)
            group.add(wireframe)
            disposables.push(geometry, material, edges, lineMat)
        }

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
            const w = container.clientWidth || 360
            const h = container.clientHeight || 280
            camera.aspect = w / h
            camera.updateProjectionMatrix()
            renderer.setSize(w, h)
        }
        window.addEventListener('resize', handleResize)

        let frameId
        const animate = () => {
            frameId = requestAnimationFrame(animate)

            if (cubeRig) {
                const u = Math.max(0, Math.min(1, unfoldRef.current))
                const angle = (1 - u) * (Math.PI / 2)
                cubeRig.frontHinge.rotation.x = -angle
                cubeRig.backHinge.rotation.x = angle
                cubeRig.topHinge.rotation.x = angle
                cubeRig.rightHinge.rotation.z = angle
                cubeRig.leftHinge.rotation.z = -angle
                cubeRig.rigRoot.position.y = -(cubeRig.S / 2) * (1 - u)
                cubeRig.rigRoot.position.z = u * 0.55

                camera.position.set(0, 2.0 + u * 3.8, 5.2 + u * 2.2)
                camera.lookAt(0, 0, 0)
            }

            if (autoRotate && !isDragging && unfoldRef.current < 0.05) {
                group.rotation.y += 0.007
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
            disposables.forEach((d) => d.dispose())
            renderer.dispose()
        }
    }, [shape, color, autoRotate])

    if (webglFailed) {
        return <SvgFallbackViewer shape={shape} unfoldProgress={unfoldProgress} />
    }

    return <div ref={containerRef} className="w-full h-full" />
}