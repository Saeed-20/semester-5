# PAI Lab 12 - OpenCV: Image Smoothing and Template Matching
# Sirf EK picture upload karo. Template (face) usi picture se khud uthaya jayega
# aur phir template matching se wahi face detect hoga.

# IMPORTS
import cv2
import numpy as np
import matplotlib.pyplot as plt
from google.colab import files

# UPLOAD IMAGE (sirf ek picture)
print("Upload Main Image")
uploaded = files.upload()
names = list(uploaded.keys())

# READ IMAGE
img = cv2.imdecode(
    np.frombuffer(uploaded[names[0]], np.uint8),
    cv2.IMREAD_COLOR
)

if img is None:
    raise ValueError("Unable to read uploaded image.")

gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

# =================================
# TEMPLATE: FACE USI PICTURE SE KHUD UTHAO
# =================================

face_cascade = cv2.CascadeClassifier(
    cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
)

faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5)

if len(faces) == 0:
    raise ValueError("Is picture mein face nahi mila. Clear front face wali picture do.")

# Sab se bara face template banega
x, y, fw, fh = max(faces, key=lambda f: f[2] * f[3])
template_gray = gray[y:y+fh, x:x+fw]
template = img[y:y+fh, x:x+fw]

print("Faces found:", len(faces))
print("Template (face) size:", template_gray.shape)

plt.figure(figsize=(4, 4))
plt.imshow(cv2.cvtColor(template, cv2.COLOR_BGR2RGB))
plt.title("Template (face from same picture)")
plt.axis("off")
plt.show()

# =================================
# ACTIVITY 1: IMAGE SMOOTHING
# =================================

average = cv2.blur(img, (5, 5))
median = cv2.medianBlur(img, 5)
gaussian = cv2.GaussianBlur(img, (5, 5), 0)
bilateral = cv2.bilateralFilter(img, 9, 75, 75)

smooth_images = [img, average, median, gaussian, bilateral]
smooth_titles = [
    "Original Image",
    "Averaging Blur",
    "Median Blur",
    "Gaussian Blur",
    "Bilateral Filter"
]

plt.figure(figsize=(15, 9))
for i in range(5):
    plt.subplot(2, 3, i+1)
    plt.imshow(cv2.cvtColor(smooth_images[i], cv2.COLOR_BGR2RGB))
    plt.title(smooth_titles[i])
    plt.axis("off")
plt.tight_layout()
plt.show()

# =================================
# ACTIVITY 1: IMAGE THRESHOLDING
# =================================

ret, th1 = cv2.threshold(gray, 160, 255, cv2.THRESH_BINARY)
ret, th2 = cv2.threshold(gray, 160, 255, cv2.THRESH_BINARY_INV)
ret, th3 = cv2.threshold(gray, 160, 255, cv2.THRESH_TRUNC)
ret, th4 = cv2.threshold(gray, 160, 255, cv2.THRESH_TOZERO)
ret, th5 = cv2.threshold(gray, 160, 255, cv2.THRESH_TOZERO_INV)

th6 = cv2.adaptiveThreshold(
    gray, 255, cv2.ADAPTIVE_THRESH_MEAN_C,
    cv2.THRESH_BINARY, 11, 2
)
th7 = cv2.adaptiveThreshold(
    gray, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
    cv2.THRESH_BINARY, 11, 2
)

threshold_images = [gray, th1, th2, th3, th4, th5, th6, th7]
threshold_titles = [
    "Grayscale", "Binary", "Binary Inverted",
    "Truncated", "To Zero", "To Zero Inverted",
    "Adaptive Mean", "Adaptive Gaussian"
]

plt.figure(figsize=(14, 10))
for i in range(8):
    plt.subplot(3, 3, i+1)
    plt.imshow(threshold_images[i], cmap="gray")
    plt.title(threshold_titles[i])
    plt.axis("off")
plt.tight_layout()
plt.show()

# =================================
# ACTIVITY 1: MORPHOLOGICAL TRANSFORMATIONS
# =================================

_, binary = cv2.threshold(gray, 127, 255, cv2.THRESH_BINARY)
kernel = np.ones((5, 5), np.uint8)

erosion = cv2.erode(binary, kernel, iterations=1)
dilation = cv2.dilate(binary, kernel, iterations=1)
opening = cv2.morphologyEx(binary, cv2.MORPH_OPEN, kernel)
closing = cv2.morphologyEx(binary, cv2.MORPH_CLOSE, kernel)
gradient = cv2.morphologyEx(binary, cv2.MORPH_GRADIENT, kernel)

morph_images = [binary, erosion, dilation, opening, closing, gradient]
morph_titles = [
    "Binary", "Erosion", "Dilation",
    "Opening", "Closing", "Morphological Gradient"
]

plt.figure(figsize=(14, 8))
for i in range(6):
    plt.subplot(2, 3, i + 1)
    plt.imshow(morph_images[i], cmap="gray")
    plt.title(morph_titles[i])
    plt.axis("off")
plt.tight_layout()
plt.show()

# =================================
# ACTIVITY 2: SINGLE TEMPLATE MATCHING
# =================================

h, w = template_gray.shape

result = cv2.matchTemplate(gray, template_gray, cv2.TM_CCOEFF_NORMED)
min_val, max_val, min_loc, max_loc = cv2.minMaxLoc(result)

top_left = max_loc
bottom_right = (top_left[0] + w, top_left[1] + h)

single_output = img.copy()
cv2.rectangle(single_output, top_left, bottom_right, (0, 255, 0), 3)

plt.figure(figsize=(12, 5))
plt.subplot(1, 2, 1)
plt.imshow(result, cmap="gray")
plt.title("Matching Result")
plt.axis("off")

plt.subplot(1, 2, 2)
plt.imshow(cv2.cvtColor(single_output, cv2.COLOR_BGR2RGB))
plt.title("Single Object Detection")
plt.axis("off")
plt.show()

print("Best Matching Score:", max_val)

# =================================
# ACTIVITY 2: MULTIPLE TEMPLATE MATCHING
# =================================

result_multiple = cv2.matchTemplate(gray, template_gray, cv2.TM_CCOEFF_NORMED)
threshold = 0.80
locations = np.where(result_multiple >= threshold)

multiple_output = img.copy()
count = 0
for pt in zip(*locations[::-1]):
    cv2.rectangle(multiple_output, pt, (pt[0] + w, pt[1] + h), (255, 0, 0), 2)
    count += 1

plt.figure(figsize=(8, 6))
plt.imshow(cv2.cvtColor(multiple_output, cv2.COLOR_BGR2RGB))
plt.title("Multiple Object Detection")
plt.axis("off")
plt.show()

print("Matching Locations:", count)

# =================================
# GRADED TASK: FACE RECOGNITION
# Template = face jo usi picture se uthaya tha,
# ab template matching se wahi face detect karo
# =================================

face_result = cv2.matchTemplate(gray, template_gray, cv2.TM_CCOEFF_NORMED)
min_val, max_val, min_loc, max_loc = cv2.minMaxLoc(face_result)

face_output = img.copy()
face_threshold = 0.70

if max_val >= face_threshold:
    top_left = max_loc
    bottom_right = (top_left[0] + w, top_left[1] + h)
    cv2.rectangle(face_output, top_left, bottom_right, (0, 255, 0), 3)
    cv2.putText(face_output, "Face Detected", (top_left[0], top_left[1] - 10),
                cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0), 2)
    print("Face Detected!")
else:
    print("Face Not Detected!")

print("Face Matching Score:", round(max_val, 3))

plt.figure(figsize=(8, 6))
plt.imshow(cv2.cvtColor(face_output, cv2.COLOR_BGR2RGB))
plt.title("Face Recognition Result")
plt.axis("off")
plt.show()

print("LAB 12 COMPLETED SUCCESSFULLY!")
