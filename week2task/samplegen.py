import cv2
import numpy as np

# 400x400 크기의 검은색 배경 생성
fake_sample = np.zeros((400, 400, 3), dtype=np.uint8)

# 왼쪽은 어둡게, 오른쪽으로 갈수록 밝게 그라데이션 추가 (깊이 차이를 보기 위함)
for i in range(400):
    fake_sample[:, i] = i // 2  # 0~200 사이의 밝기값

# 가운데에 흰색 사각형 추가 (가장 튀어나와 보일 부분)
cv2.rectangle(fake_sample, (150, 150), (250, 250), (255, 255, 255), -1)

# 이미지 저장
cv2.imwrite('sample.jpg', fake_sample)
print("테스트용 sample.jpg 파일이 생성되었습니다.")