"""Run only in a new Blender background process. The fragments share Blender's main scene."""
import bpy
from pathlib import Path
import sys

if not bpy.app.background:
    raise RuntimeError("Use a fresh Blender background process.")
SOURCE=Path(__file__).resolve().parent
ARGS=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
OUT=Path(ARGS[0]).resolve() if ARGS else SOURCE.parent/'models'
OUT.mkdir(parents=True,exist_ok=True)

def load_fragments():
    for name in ('base','cycle','portrait','groom','fringe','wind','wardrobe','passenger','indigo','carrier','pinafore','picnic','lake','vegetation','village','points','assemble','drive','export'):
        file=SOURCE/(name+'.py')
        exec(compile(file.read_text(),str(file),'exec'),globals())

if __name__=='__main__':
    load_fragments()
    assemble()
    export_files()
