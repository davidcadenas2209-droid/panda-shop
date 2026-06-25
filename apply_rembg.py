import os
from rembg import remove
from PIL import Image

def process_image(input_path, output_path):
    print(f"Processing {input_path}...")
    try:
        input_image = Image.open(input_path)
        # Using rembg to remove the background automatically with AI
        output_image = remove(input_image)
        output_image.save(output_path, "PNG")
        print(f"Saved to {output_path}")
    except Exception as e:
        print(f"Error processing {input_path}: {e}")

images = {
    r"C:\Users\D A V I D\.gemini\antigravity\brain\0608cda5-f8f2-4273-8ae8-27ba32b7eb8b\hq_tshirt_1781354492917.png": r"d:\PAGINA PANDA\uploads\mockup_tshirt.png",
    r"C:\Users\D A V I D\.gemini\antigravity\brain\0608cda5-f8f2-4273-8ae8-27ba32b7eb8b\hq_hoodie_1781354505528.png": r"d:\PAGINA PANDA\uploads\mockup_hoodie.png",
    r"C:\Users\D A V I D\.gemini\antigravity\brain\0608cda5-f8f2-4273-8ae8-27ba32b7eb8b\hq_tote_1781354521091.png": r"d:\PAGINA PANDA\uploads\mockup_tote.png",
    r"C:\Users\D A V I D\.gemini\antigravity\brain\0608cda5-f8f2-4273-8ae8-27ba32b7eb8b\hq_cap_1781354536334.png": r"d:\PAGINA PANDA\uploads\mockup_cap.png"
}

for inp, outp in images.items():
    process_image(inp, outp)
