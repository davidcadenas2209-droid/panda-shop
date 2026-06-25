from PIL import Image
import os

def remove_background(image_path, output_path, tolerance=30):
    img = Image.open(image_path).convert("RGBA")
    data = img.getdata()
    
    # Get background color from top-left pixel
    bg_color = data[0]
    
    new_data = []
    for item in data:
        # Check if pixel is similar to background
        if abs(item[0] - bg_color[0]) < tolerance and \
           abs(item[1] - bg_color[1]) < tolerance and \
           abs(item[2] - bg_color[2]) < tolerance:
            # Change to transparent
            new_data.append((255, 255, 255, 0))
        else:
            new_data.append(item)
            
    img.putdata(new_data)
    img.save(output_path, "PNG")

mockups = ['mockup_tshirt.png', 'mockup_hoodie.png', 'mockup_tote.png', 'mockup_cap.png']

for m in mockups:
    path = os.path.join('uploads', m)
    if os.path.exists(path):
        print(f"Processing {m}...")
        remove_background(path, path)
        print(f"Done {m}")
