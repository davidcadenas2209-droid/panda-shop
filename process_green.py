from PIL import Image

def remove_green(image_path, output_path, tolerance=100):
    img = Image.open(image_path).convert("RGBA")
    data = img.getdata()
    
    new_data = []
    for item in data:
        # Check if pixel is predominantly green
        # R, G, B, A = item
        # If Green is significantly higher than Red and Blue, make it transparent
        r, g, b, a = item
        if g > r + 30 and g > b + 30 and g > 100:
            new_data.append((255, 255, 255, 0))
        else:
            new_data.append(item)
            
    img.putdata(new_data)
    img.save(output_path, "PNG")

remove_green(r"C:\Users\D A V I D\.gemini\antigravity\brain\0608cda5-f8f2-4273-8ae8-27ba32b7eb8b\mockup_tshirt_1781354053247.png", r"d:\PAGINA PANDA\uploads\mockup_tshirt.png")
