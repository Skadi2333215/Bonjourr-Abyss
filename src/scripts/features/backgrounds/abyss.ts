import { OceanEngine } from './ocean/engine.ts'

let dispose: (() => void) | undefined

export function toggleOcean(enabled: boolean): void {
    if (!enabled) {
        dispose?.()
        dispose = undefined
        return
    }

    const wrapper = document.getElementById('background-wrapper')
    if (!wrapper || dispose) return

    document.getElementById('background-media')?.replaceChildren()
    const canvas = document.createElement('canvas')
    canvas.id = 'abyss'
    canvas.setAttribute('aria-hidden', 'true')
    wrapper.prepend(canvas)
    wrapper.classList.remove('hidden')

    let engine: OceanEngine | undefined
    function start(): void {
        engine?.destroy()
        const theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
        engine = new OceanEngine(canvas, undefined, {
            theme,
            forceMotion: document.documentElement.dataset.abyssMotion === 'always',
        })
    }

    start()
    const observer = new MutationObserver(start)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    dispose = () => {
        observer.disconnect()
        engine?.destroy()
        canvas.remove()
    }
}
