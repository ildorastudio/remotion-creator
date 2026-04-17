from typing import List, Dict, Any, Optional

BASE_COMPOSITIONS = [
    {
        "id": "01-hello-world",
        "title": "Hello World",
        "description": "A simple introduction template with animated title and subtitle.",
        "category": "foundation",
        "width": 1920,
        "height": 1080,
        "fps": 30,
        "default_props": {
            "title": "Hello Remotion!",
            "subtitle": "Welcome to the world of programmatic video.",
            "theme": {
                "primaryColor": "#000000",
                "secondaryColor": "#0070f3",
                "textColor": "#ffffff",
            },
        },
    },
    {
        "id": "02-text-animations",
        "title": "Text Animations",
        "description": "Showcase various text animation techniques.",
        "category": "foundation",
        "width": 1920,
        "height": 1080,
        "fps": 30,
        "default_props": {
            "title": "Dynamic Text",
            "subtitle": "Built with Remotion",
            "typewriterText": "Initializing system... Loading assets...",
        },
    },
    {
        "id": "03-scene-slideshow",
        "title": "Scene Slideshow",
        "description": "A dynamic slideshow with image scenes and captions.",
        "category": "marketing",
        "width": 1920,
        "height": 1080,
        "fps": 30,
        "default_props": {
            "scenes": [
                {
                    "imageUrl": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80",
                    "caption": "Explore the Mountains",
                },
                {
                    "imageUrl": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80",
                    "caption": "Relax by the Sea",
                },
                {
                    "imageUrl": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1920&q=80",
                    "caption": "Deep in the Forest",
                },
            ]
        },
    },
    {
        "id": "04-social-post",
        "title": "Social Post",
        "description": "A vertical story-style post for social media.",
        "category": "social",
        "width": 1080,
        "height": 1920,
        "fps": 30,
        "default_props": {
            "username": "@antigravity_ai",
            "avatarUrl": "https://github.com/shadcn.png",
            "postDate": "April 14, 2026",
            "imageText": "Code Your Dreams into Reality",
            "backgroundColor": "#6366f1",
        },
    },
    {
        "id": "05-audio-visualizer",
        "title": "Audio Visualizer",
        "description": "A synchronized waveform visualizer for audio files.",
        "category": "utility",
        "width": 1920,
        "height": 1080,
        "fps": 30,
        "default_props": {
            "audioUrl": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
            "barCount": 64,
            "color": "#1db954",
        },
    },
    {
        "id": "06-creative-intro",
        "title": "Creative Intro",
        "description": "A visually stunning, high-energy introduction with geometric animations and particles.",
        "category": "creative",
        "width": 1920,
        "height": 1080,
        "fps": 30,
        "default_props": {
            "title": "ANTIGRAVITY",
            "subtitle": "pioneering the future of agentic coding",
            "theme": {
                "primaryColor": "#a855f7",
                "secondaryColor": "#06b6d4",
                "backgroundColor": "#030712",
                "textColor": "#f8fafc",
            },
        },
    },
]


def get_catalogue() -> List[Dict[str, Any]]:
    catalogue = []
    for comp in BASE_COMPOSITIONS:
        catalogue.append(comp)
        # Only add portrait variant for landscape compositions (mirrors Root.tsx logic)
        if comp["width"] > comp["height"]:
            portrait = {**comp, "id": f"{comp['id']}-portrait", "width": 1080, "height": 1920}
            catalogue.append(portrait)
    return catalogue


def get_composition(composition_id: str) -> Optional[Dict[str, Any]]:
    cat = get_catalogue()
    return next((c for c in cat if c["id"] == composition_id), None)
