import numpy as np
import cv2
import matplotlib.pyplot as plt

# 1. 이미지 로드 (아까 만든 sample.jpg 사용)
img = cv2.imread('sample.jpg')
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

# 2. 연산 속도와 시각화를 위해 이미지 크기 축소 (예: 100x100)
gray_small = cv2.resize(gray, (100, 100))

# 3. 좌표 격자 생성
h, w = gray_small.shape
x = np.arange(0, w)
y = np.arange(0, h)
X, Y = np.meshgrid(x, y)

# 4. 3D 그래프 생성
fig = plt.figure(figsize=(10, 8))
ax = fig.add_subplot(111, projection='3d')

# 5. 서피스 플롯 그리기 (밝기값을 Z축 높이로 설정)
# cmap='jet'는 낮은 곳은 파랑, 높은 곳은 빨강으로 표시합니다.
surf = ax.plot_surface(X, Y, gray_small, cmap='jet', edgecolor='none')

# 6. 라벨 설정
ax.set_title('2D to 3D Conversion Result (Depth Visualization)')
ax.set_zlabel('Intensity (Depth)')
fig.colorbar(surf, ax=ax, shrink=0.5, aspect=5)

# 7. 출력
plt.show()