import * as Scene from "@/lib/scenes/Scene.js";
import { useEffect, useRef } from 'react';
import sources from '@/lib/scenes/sources';
import Renderer from '@/lib/threejs/Renderer.js';
import Sizes from '@/lib/threejs/utils/Sizes.js'
import Time from '@/lib/threejs/utils/Time.js'
import MouseEvent from '@/lib/threejs/utils/MouseEvents.js'
import Resources from '@/lib/threejs/utils/Resources';


function SceneViewport() {
    const resources = new Resources(sources);
    const canvasRef = useRef();
    const initialized = useRef(false);

    useEffect(() => {
        if (initialized.current) {
            return;
        }
        initialized.current = true;

        const canvas = canvasRef.current;
        let sizes = new Sizes()
        let time = new Time()
        let mouseEvent = new MouseEvent();

        let bgColor = '#F3F3F3';

        let renderer = new Renderer(canvas, sizes, bgColor);

        Scene.init(bgColor, canvas);

        resources.on('ready', () =>
        {
            loadScenes();
        })

        // Resize event
        sizes.on('resize', () =>
        {
            resize()
        })

        // Time tick event
        time.on('tick', () =>
        {
            update()
        })

        mouseEvent.on('mousemove', (position) =>
        {
            Scene.mouseMove?.(position)
        })

        function resize()
        {
            Scene.resize?.()
            renderer.resize()
        }

        function update()
        {
            renderer.clearForUpdate();
            Scene.update?.(time);
            renderer.update?.(Scene.getScene());
        }

        function loadScenes() {
            Scene.loadScene?.(resources);
            Scene.addToDebug?.();
        }
        return () => {
            resources.off('ready');
            sizes.off('resize');
            time.off('tick');
            mouseEvent.off('mousemove');
            Scene.destroy();
            renderer.destroy();
            initialized.current = false;
            };
    }, []);

    return (
        <div style={{ width: '100vw', height: '100vh' }}>
            <div id="sceneGUI" style={{zIndex: 1000, position: 'absolute'}}></div>
            <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
        </div>
    );
}

export default SceneViewport;