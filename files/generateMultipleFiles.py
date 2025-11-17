import os

# Calculate the size of each file
file_size = 70 * 1024 * 1024  # 70 MB per file, adjust if needed
num_files = 50  # Total files to generate

for i in range(num_files):
    filename = f"textfile_{i+1}.txt"
    with open(filename, 'wb') as f:
        f.write(b'A' * file_size)  # Fill the file with 'A', you can use any text pattern
    print(f"Created {filename} with size {file_size // (1024 * 1024)} MB")

print("50 files generated, exceeding 3 GB in total.")