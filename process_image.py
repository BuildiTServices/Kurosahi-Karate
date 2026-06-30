import os
from PIL import Image, ImageOps
from rembg import remove

def process_image(input_path, output_path):
    print(f"Loading {input_path}...")
    try:
        # Load the input image
        input_image = Image.open(input_path)
        
        print("Removing background...")
        # Remove the background
        no_bg_image = remove(input_image)
        
        print("Flipping image horizontally...")
        # Flip the image horizontally
        flipped_image = ImageOps.mirror(no_bg_image)
        
        print(f"Saving to {output_path}...")
        # Save the result
        flipped_image.save(output_path)
        print("Done!")
    except Exception as e:
        print(f"Error processing image: {e}")

if __name__ == "__main__":
    input_file = "public/about_char.png"
    output_file = "public/about_char_processed.png"
    
    if not os.path.exists(input_file):
        print(f"Error: {input_file} not found.")
    else:
        process_image(input_file, output_file)
