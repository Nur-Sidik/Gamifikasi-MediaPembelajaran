import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

function createRectPanel(w, d, colorHex) {
    const geom = new THREE.PlaneGeometry(w, d)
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

function createTriPanel(verts, colorHex) {
    const geom = new THREE.BufferGeometry()
    const positions = new Float32Array([
        verts[0][0], verts[0][1], verts[0][2],
        verts[1][0], verts[1][1], verts[1][2],
        verts[2][0], verts[2][1], verts[2][2],
    ])
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geom.computeVertexNormals()

    const mat = new THREE.MeshStandardMaterial({
        color: colorHex,
        roughness: 0.4,
        metalness: 0.05,
        transparent: true,
        opacity: 0.9,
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

function SvgFallbackViewer({ shape, unfoldProgress = 0, orientation = 'rebah' }) {
    const isUnfolded = unfoldProgress >= 0.45

    return (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
            {shape === 'kubus' && isUnfolded ? (
                <svg viewBox="0 0 280 210" className="w-full max-w-[270px] h-auto">
                    {[[70, 10], [10, 70], [70, 70], [130, 70], [190, 70], [70, 130]].map(([x, y], i) => (
                        <rect key={i} x={x} y={y} width="54" height="54" rx="4" fill="rgba(56,189,248,0.78)" stroke="#fff" strokeWidth="3" />
                    ))}
                </svg>
            ) : shape === 'balok' && isUnfolded ? (
                <svg viewBox="0 0 320 200" className="w-full max-w-[300px] h-auto">
                    <rect x="85" y="16" width="90" height="40" rx="3" fill="#f59e0b" stroke="#fff" strokeWidth="2.5" />
                    <rect x="35" y="60" width="46" height="60" rx="3" fill="#38bdf8" stroke="#fff" strokeWidth="2.5" />
                    <rect x="85" y="60" width="90" height="60" rx="3" fill="#10b981" stroke="#fff" strokeWidth="2.5" />
                    <rect x="179" y="60" width="46" height="60" rx="3" fill="#38bdf8" stroke="#fff" strokeWidth="2.5" />
                    <rect x="229" y="60" width="90" height="60" rx="3" fill="#10b981" stroke="#fff" strokeWidth="2.5" />
                    <rect x="85" y="124" width="90" height="40" rx="3" fill="#f59e0b" stroke="#fff" strokeWidth="2.5" />
                </svg>
            ) : shape === 'prisma' && isUnfolded ? (
                <svg viewBox="0 0 300 200" className="w-full max-w-[290px] h-auto">
                    <polygon points="118,52 182,52 150,12" fill="#38bdf8" stroke="#fff" strokeWidth="2.5" />
                    <rect x="52" y="54" width="64" height="92" fill="#f59e0b" stroke="#fff" strokeWidth="2.5" />
                    <rect x="118" y="54" width="64" height="92" fill="#fbbf24" stroke="#fff" strokeWidth="2.5" />
                    <rect x="184" y="54" width="64" height="92" fill="#f59e0b" stroke="#fff" strokeWidth="2.5" />
                    <polygon points="118,148 182,148 150,188" fill="#38bdf8" stroke="#fff" strokeWidth="2.5" />
                </svg>
            ) : shape === 'limas-segiempat' && isUnfolded ? (
                <svg viewBox="0 0 260 220" className="w-full max-w-[240px] h-auto">
                    <rect x="92" y="72" width="76" height="76" fill="#a78bfa" stroke="#fff" strokeWidth="2.5" />
                    <polygon points="92,72 168,72 130,14" fill="#c4b5fd" stroke="#fff" strokeWidth="2.5" />
                    <polygon points="92,148 168,148 130,206" fill="#c4b5fd" stroke="#fff" strokeWidth="2.5" />
                    <polygon points="92,72 92,148 34,110" fill="#8b5cf6" stroke="#fff" strokeWidth="2.5" />
                    <polygon points="168,72 168,148 226,110" fill="#8b5cf6" stroke="#fff" strokeWidth="2.5" />
                </svg>
            ) : (
                <svg viewBox="0 0 240 200" className="w-full max-w-[230px] h-auto">
                    {shape === 'prisma' ? (
                        orientation === 'tegak' ? (
                            <>
                                <polygon points="75,55 165,55 120,25" fill="#38bdf8" stroke="#fff" strokeWidth="2.5" />
                                <rect x="75" y="55" width="90" height="105" fill="#f59e0b" stroke="#fff" strokeWidth="2.5" />
                                <polygon points="75,160 165,160 120,184" fill="#0284c7" stroke="#fff" strokeWidth="2.5" />
                            </>
                        ) : (
                            <>
                                <polygon points="48,150 96,60 144,150" fill="#38bdf8" stroke="#fff" strokeWidth="2.5" />
                                <polygon points="96,60 166,42 208,132 144,150" fill="#f59e0b" stroke="#fff" strokeWidth="2.5" />
                            </>
                        )
                    ) : shape === 'limas-segitiga' ? (
                        <>
                            <polygon points="120,26 52,154 134,174" fill="rgba(244,114,182,0.82)" stroke="#fff" strokeWidth="2.5" />
                            <polygon points="120,26 134,174 196,138" fill="rgba(219,39,119,0.72)" stroke="#fff" strokeWidth="2.5" />
                        </>
                    ) : shape === 'limas-segiempat' ? (
                        <>
                            <polygon points="120,26 48,148 124,174" fill="rgba(167,139,250,0.85)" stroke="#fff" strokeWidth="2.5" />
                            <polygon points="120,26 124,174 196,144" fill="rgba(124,58,237,0.78)" stroke="#fff" strokeWidth="2.5" />
                        </>
                    ) : shape === 'balok' ? (
                        <>
                            <polygon points="35,75 155,75 195,45 75,45" fill="#10b981" stroke="#fff" strokeWidth="2.5" />
                            <rect x="35" y="75" width="120" height="78" fill="#f59e0b" stroke="#fff" strokeWidth="2.5" />
                            <polygon points="155,75 195,45 195,123 155,153" fill="#38bdf8" stroke="#fff" strokeWidth="2.5" />
                        </>
                    ) : (
                        <>
                            <polygon points="65,65 150,65 185,38 100,38" fill="#7dd3fc" stroke="#fff" strokeWidth="2.5" />
                            <rect x="65" y="65" width="85" height="85" fill="#38bdf8" stroke="#fff" strokeWidth="2.5" />
                            <polygon points="150,65 185,38 185,123 150,150" fill="#0284c7" stroke="#fff" strokeWidth="2.5" />
                        </>
                    )}
                </svg>
            )}
            <p className="mt-2 text-base font-bold text-white/80">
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
    orientation = 'rebah', // 'rebah' | 'tegak' khusus prisma
}) {
    const containerRef = useRef(null)
    const unfoldRef = useRef(unfoldProgress)
    const orientRef = useRef(orientation)
    const [webglFailed, setWebglFailed] = useState(false)

    useEffect(() => {
        unfoldRef.current = unfoldProgress
    }, [unfoldProgress])

    useEffect(() => {
        orientRef.current = orientation
    }, [orientation])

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

        const ambient = new THREE.AmbientLight(0xffffff, 0.82)
        scene.add(ambient)

        const dirLight = new THREE.DirectionalLight(0xfff7ed, 0.9)
        dirLight.position.set(5, 8, 6)
        scene.add(dirLight)

        const group = new THREE.Group()
        scene.add(group)

        const disposables = []
        let rig = null

        if (shape === 'kubus' || shape === 'balok') {
            const P = shape === 'balok' ? 2.2 : 1.6
            const L = shape === 'balok' ? 1.45 : 1.6
            const T = shape === 'balok' ? 1.05 : 1.6

            // Pasangan warna kongruen jelas pada balok
            const cTopBot = shape === 'balok' ? 0x10b981 : color
            const cFrontBack = shape === 'balok' ? 0xf59e0b : 0x0ea5e9
            const cLeftRight = shape === 'balok' ? 0x38bdf8 : 0x0284c7

            const rigRoot = new THREE.Group()
            group.add(rigRoot)

            const bottom = createRectPanel(P, L, cTopBot)
            rigRoot.add(bottom.holder)
            disposables.push(...bottom.disposables)

            const frontHinge = new THREE.Group()
            frontHinge.position.set(0, 0, L / 2)
            const front = createRectPanel(P, T, cFrontBack)
            front.holder.position.set(0, 0, T / 2)
            frontHinge.add(front.holder)
            rigRoot.add(frontHinge)
            disposables.push(...front.disposables)

            const backHinge = new THREE.Group()
            backHinge.position.set(0, 0, -L / 2)
            const back = createRectPanel(P, T, cFrontBack)
            back.holder.position.set(0, 0, -T / 2)
            backHinge.add(back.holder)
            rigRoot.add(backHinge)
            disposables.push(...back.disposables)

            const topHinge = new THREE.Group()
            topHinge.position.set(0, 0, -T)
            const top = createRectPanel(P, L, cTopBot)
            top.holder.position.set(0, 0, -L / 2)
            topHinge.add(top.holder)
            backHinge.add(topHinge)
            disposables.push(...top.disposables)

            const rightHinge = new THREE.Group()
            rightHinge.position.set(P / 2, 0, 0)
            const right = createRectPanel(T, L, cLeftRight)
            right.holder.position.set(T / 2, 0, 0)
            rightHinge.add(right.holder)
            rigRoot.add(rightHinge)
            disposables.push(...right.disposables)

            const leftHinge = new THREE.Group()
            leftHinge.position.set(-P / 2, 0, 0)
            const left = createRectPanel(T, L, cLeftRight)
            left.holder.position.set(-T / 2, 0, 0)
            leftHinge.add(left.holder)
            rigRoot.add(leftHinge)
            disposables.push(...left.disposables)

            rig = { type: 'box', T, rigRoot, frontHinge, backHinge, topHinge, rightHinge, leftHinge }
            group.rotation.y = 0.55
            group.rotation.x = 0.2
        } else if (shape === 'prisma') {
            const A = 1.45
            const H_TRI = (A * Math.sqrt(3)) / 2
            const LEN = 2.2

            const rigRoot = new THREE.Group()
            group.add(rigRoot)

            // 3 persegi panjang (sisi tegak = kuning/oranye)
            const mid = createRectPanel(A, LEN, 0xfbbf24)
            rigRoot.add(mid.holder)
            disposables.push(...mid.disposables)

            const leftHinge = new THREE.Group()
            leftHinge.position.set(-A / 2, 0, 0)
            const leftFace = createRectPanel(A, LEN, 0xf59e0b)
            leftFace.holder.position.set(-A / 2, 0, 0)
            leftHinge.add(leftFace.holder)
            rigRoot.add(leftHinge)
            disposables.push(...leftFace.disposables)

            const rightHinge = new THREE.Group()
            rightHinge.position.set(A / 2, 0, 0)
            const rightFace = createRectPanel(A, LEN, 0xf59e0b)
            rightFace.holder.position.set(A / 2, 0, 0)
            rightHinge.add(rightFace.holder)
            rigRoot.add(rightHinge)
            disposables.push(...rightFace.disposables)

            // 2 segitiga alas & tutup (biru cerah agar kontras)
            const frontHinge = new THREE.Group()
            frontHinge.position.set(0, 0, LEN / 2)
            const frontTri = createTriPanel(
                [[-A / 2, 0, 0], [A / 2, 0, 0], [0, 0, H_TRI]],
                0x38bdf8
            )
            frontHinge.add(frontTri.holder)
            rigRoot.add(frontHinge)
            disposables.push(...frontTri.disposables)

            const backHinge = new THREE.Group()
            backHinge.position.set(0, 0, -LEN / 2)
            const backTri = createTriPanel(
                [[-A / 2, 0, 0], [A / 2, 0, 0], [0, 0, -H_TRI]],
                0x38bdf8
            )
            backHinge.add(backTri.holder)
            rigRoot.add(backHinge)
            disposables.push(...backTri.disposables)

            rig = { type: 'prisma', H_TRI, rigRoot, leftHinge, rightHinge, frontHinge, backHinge }
            group.rotation.y = 0.55
            group.rotation.x = 0.18
        } else if (shape === 'limas-segiempat') {
            const B = 1.75
            const SH = 1.85
            const foldMax = Math.PI - Math.acos((B / 2) / SH)

            const rigRoot = new THREE.Group()
            group.add(rigRoot)

            // Alas persegi
            const base = createRectPanel(B, B, 0x7c3aed)
            rigRoot.add(base.holder)
            disposables.push(...base.disposables)

            // 4 sisi tegak segitiga
            const frontHinge = new THREE.Group()
            frontHinge.position.set(0, 0, B / 2)
            const frontTri = createTriPanel([[-B / 2, 0, 0], [B / 2, 0, 0], [0, 0, SH]], 0xa78bfa)
            frontHinge.add(frontTri.holder)
            rigRoot.add(frontHinge)
            disposables.push(...frontTri.disposables)

            const backHinge = new THREE.Group()
            backHinge.position.set(0, 0, -B / 2)
            const backTri = createTriPanel([[-B / 2, 0, 0], [B / 2, 0, 0], [0, 0, -SH]], 0xa78bfa)
            backHinge.add(backTri.holder)
            rigRoot.add(backHinge)
            disposables.push(...backTri.disposables)

            const rightHinge = new THREE.Group()
            rightHinge.position.set(B / 2, 0, 0)
            const rightTri = createTriPanel([[0, 0, -B / 2], [0, 0, B / 2], [SH, 0, 0]], 0xc4b5fd)
            rightHinge.add(rightTri.holder)
            rigRoot.add(rightHinge)
            disposables.push(...rightTri.disposables)

            const leftHinge = new THREE.Group()
            leftHinge.position.set(-B / 2, 0, 0)
            const leftTri = createTriPanel([[0, 0, -B / 2], [0, 0, B / 2], [-SH, 0, 0]], 0xc4b5fd)
            leftHinge.add(leftTri.holder)
            rigRoot.add(leftHinge)
            disposables.push(...leftTri.disposables)

            rig = { type: 'limas4', foldMax, rigRoot, frontHinge, backHinge, rightHinge, leftHinge }
            group.rotation.y = 0.55
            group.rotation.x = 0.2
        } else {
            // Limas segitiga (Tetrahedron/Cone 3 sisi)
            const geometry = new THREE.ConeGeometry(1.5, 2.2, 3)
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
            const u = Math.max(0, Math.min(1, unfoldRef.current))

            if (rig?.type === 'box') {
                const angle = (1 - u) * (Math.PI / 2)
                rig.frontHinge.rotation.x = -angle
                rig.backHinge.rotation.x = angle
                rig.topHinge.rotation.x = angle
                rig.rightHinge.rotation.z = angle
                rig.leftHinge.rotation.z = -angle
                rig.rigRoot.position.y = -(rig.T / 2) * (1 - u)
                rig.rigRoot.position.z = u * 0.5
                camera.position.set(0, 2.0 + u * 4.2, 5.4 + u * 2.4)
                camera.lookAt(0, 0, 0)
            } else if (rig?.type === 'prisma') {
                const sideAngle = (1 - u) * ((2 * Math.PI) / 3)
                const endAngle = (1 - u) * (Math.PI / 2)
                rig.leftHinge.rotation.z = -sideAngle
                rig.rightHinge.rotation.z = sideAngle
                rig.frontHinge.rotation.x = -endAngle
                rig.backHinge.rotation.x = endAngle

                const targetStand = orientRef.current === 'tegak' && u < 0.08 ? -Math.PI / 2 : 0
                rig.rigRoot.rotation.x += (targetStand - rig.rigRoot.rotation.x) * 0.12
                rig.rigRoot.position.y = -(rig.H_TRI / 2) * (1 - u) * (targetStand === 0 ? 1 : 0)
                camera.position.set(0, 2.0 + u * 4.2, 5.4 + u * 2.4)
                camera.lookAt(0, 0, 0)
            } else if (rig?.type === 'limas4') {
                const fold = (1 - u) * rig.foldMax
                rig.frontHinge.rotation.x = -fold
                rig.backHinge.rotation.x = fold
                rig.rightHinge.rotation.z = fold
                rig.leftHinge.rotation.z = -fold
                rig.rigRoot.position.y = -0.75 * (1 - u)
                camera.position.set(0, 2.0 + u * 4.4, 5.4 + u * 2.5)
                camera.lookAt(0, 0, 0)
            }

            if (autoRotate && !isDragging && u < 0.05) {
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
        return <SvgFallbackViewer shape={shape} unfoldProgress={unfoldProgress} orientation={orientation} />
    }

    return <div ref={containerRef} className="w-full h-full" />
}